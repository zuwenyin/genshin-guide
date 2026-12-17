#!/usr/bin/env node
// tools/verify-site.js
// 全站端到端验证（可重复运行）：无头 Chrome + CDP（原生 WebSocket，无 npm 依赖）。
//   - 输出 PASS/FAIL 清单（每条带数字/文本证据）
//   - 截图写入 tools/_shots/verify-*.png
//   - 结构化结果写入 tools/_shots/verify-report.json
// 只写 tools/_shots/verify-*，不修改项目源文件。
// 用法：node tools/verify-site.js
// 可选环境变量：VERIFY_BASE（默认 http://127.0.0.1:8765/）、CHROME_PATH、PYTHON_PATH。

import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const BASE = process.env.VERIFY_BASE || "http://127.0.0.1:8765/";
const CHROME =
  process.env.CHROME_PATH ||
  (process.platform === "win32"
    ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
    : process.platform === "darwin"
      ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
      : "google-chrome");
const PY =
  process.env.PYTHON_PATH ||
  (process.platform === "win32" ? "python" : "python3");
const SHOTS = join(ROOT, "tools", "_shots");
const VIEW_W = 1400;
const VIEW_H = 1200;
const FAVICON = "favicon.ico";
const TILE_MARK = "/assets/map-tiles/";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const infoLog = [];
const shotLog = [];
const json = (v) => JSON.stringify(v);

function check(id, ok, evidence) {
  const status = ok ? "PASS" : "FAIL";
  results.push({ id, status, evidence });
  console.log(`[${status}] ${id} :: ${evidence}`);
}
function note(id, msg) {
  infoLog.push({ id, msg });
  console.log(`[INFO] ${id} :: ${msg}`);
}

function killTree(proc) {
  if (!proc || !proc.pid) return;
  try {
    if (process.platform === "win32") {
      spawnSync("taskkill", ["/PID", String(proc.pid), "/T", "/F"], {
        stdio: "ignore",
        windowsHide: true,
      });
    } else {
      proc.kill("SIGKILL");
    }
  } catch {
    /* ignore */
  }
}

/* ---------------- 服务器 ---------------- */

async function serverOk() {
  try {
    const r = await fetch(BASE, { signal: AbortSignal.timeout(1500) });
    return r.ok;
  } catch {
    return false;
  }
}

async function ensureServer() {
  if (await serverOk()) {
    note("SERVER", `复用已在运行的本地服务器 ${BASE}`);
    return null;
  }
  const py = existsSync(PY) ? PY : "python";
  const proc = spawn(py, ["server.py", "8765"], {
    cwd: ROOT,
    stdio: "ignore",
    windowsHide: true,
  });
  for (let i = 0; i < 60; i++) {
    await sleep(250);
    if (await serverOk()) {
      note("SERVER", `已自行启动 server.py (pid=${proc.pid})，验证结束后关闭`);
      return proc;
    }
  }
  killTree(proc);
  throw new Error("无法启动或连接本地服务器 8765（" + BASE + "）");
}

/* ---------------- CDP ---------------- */

class CDP {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 0;
    this.pending = new Map();
    this.events = [];
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    this.ws.onmessage = (ev) => this._msg(JSON.parse(ev.data));
    await new Promise((res, rej) => {
      this.ws.onopen = () => res();
      this.ws.onerror = () => rej(new Error("WebSocket 连接失败"));
    });
  }
  _msg(d) {
    if (d.id && this.pending.has(d.id)) {
      const p = this.pending.get(d.id);
      this.pending.delete(d.id);
      if (d.error) p.reject(new Error(JSON.stringify(d.error)));
      else p.resolve(d.result);
    } else if (d.method) {
      this.events.push(d);
    }
  }
  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.nextId;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    try {
      this.ws.close();
    } catch {
      /* ignore */
    }
  }
}

function analyze(evts) {
  const out = {
    jsErrors: [],
    consoleErrors: [],
    consoleWarns: [],
    logErrors: [],
    httpErrors: [],
    tileErrors: [],
    ignoredHttp: [],
    aborted: 0,
    netFailures: [],
  };
  for (const e of evts) {
    if (e.method === "Runtime.exceptionThrown") {
      const d = e.params.exceptionDetails || {};
      const desc =
        (d.exception && (d.exception.description || d.exception.value)) || d.text || "Runtime.exceptionThrown";
      out.jsErrors.push(String(desc).split("\n").slice(0, 4).join(" | "));
    } else if (e.method === "Runtime.consoleAPICalled") {
      const txt = (e.params.args || [])
        .map((a) => (a.value !== undefined ? String(a.value) : a.description || a.type || ""))
        .join(" ");
      if (e.params.type === "error") out.consoleErrors.push(txt.slice(0, 400));
      else if (e.params.type === "warning") out.consoleWarns.push(txt.slice(0, 400));
    } else if (e.method === "Log.entryAdded") {
      const en = e.params.entry || {};
      if (en.level === "error") {
        const url = en.url || "";
        if (url.includes(FAVICON)) out.ignoredHttp.push({ text: en.text, url });
        else if (url.includes(TILE_MARK)) out.tileErrors.push({ text: en.text, url });
        else out.logErrors.push({ text: en.text, url });
      }
    } else if (e.method === "Network.responseReceived") {
      const r = e.params.response || {};
      if (r.status >= 400) {
        const url = r.url || "";
        const item = { status: r.status, url };
        if (url.includes(FAVICON)) out.ignoredHttp.push(item);
        else if (url.includes(TILE_MARK)) out.tileErrors.push(item);
        else out.httpErrors.push(item);
      }
    } else if (e.method === "Network.loadingFailed") {
      if (e.params.errorText === "net::ERR_ABORTED") out.aborted++;
      else out.netFailures.push({ error: e.params.errorText, type: e.params.type });
    }
  }
  return out;
}

function evClean(ev) {
  return (
    ev.jsErrors.length === 0 &&
    ev.consoleErrors.length === 0 &&
    ev.logErrors.length === 0 &&
    ev.httpErrors.length === 0 &&
    ev.netFailures.length === 0
  );
}

function evEvidence(ev) {
  const parts = [
    `JS异常=${ev.jsErrors.length}`,
    `console.error=${ev.consoleErrors.length}`,
    `Log错误(非favicon/瓦片)=${ev.logErrors.length}`,
    `HTTP>=400(非favicon/瓦片)=${ev.httpErrors.length}`,
    `网络失败(非abort)=${ev.netFailures.length}`,
    `favicon404忽略=${ev.ignoredHttp.length}`,
    `瓦片404=${ev.tileErrors.length}`,
    `console.warn=${ev.consoleWarns.length}`,
    `abort=${ev.aborted}`,
  ];
  let s = parts.join(" ");
  const first = [
    ...ev.jsErrors.map((x) => "JS: " + x),
    ...ev.consoleErrors.map((x) => "console.error: " + x),
    ...ev.logErrors.map((x) => "Log: " + x.text + " @" + x.url),
    ...ev.httpErrors.map((x) => "HTTP " + x.status + " " + x.url),
    ...ev.netFailures.map((x) => "net: " + x.error),
  ];
  if (first.length) s += " | 首条: " + String(first[0]).slice(0, 260);
  return s;
}

function evNote(id, ev) {
  if (ev.consoleWarns.length) {
    note(id + "-warn", `console.warn x${ev.consoleWarns.length}: ${ev.consoleWarns[0].slice(0, 200)}`);
  }
  if (ev.tileErrors.length) {
    note(id + "-tile404", `地图瓦片 404 x${ev.tileErrors.length}: ${ev.tileErrors[0].url || ev.tileErrors[0].text}`);
  }
  if (ev.ignoredHttp.length) {
    note(id + "-ignored", `已忽略 favicon.ico 404 x${ev.ignoredHttp.length}`);
  }
}

/* ---------------- Chrome 启动 ---------------- */

async function launchChrome() {
  const port = 9400 + Math.floor(Math.random() * 400);
  const profile = mkdtempSync(join(tmpdir(), "verify-site-"));
  const proc = spawn(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-background-networking",
      "--disable-sync",
      "--mute-audio",
      "--remote-debugging-port=" + port,
      "--user-data-dir=" + profile,
      "--window-size=" + VIEW_W + "," + VIEW_H,
      "about:blank",
    ],
    { stdio: "ignore", windowsHide: true }
  );
  let target = null;
  const t0 = Date.now();
  while (Date.now() - t0 < 20000) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(1000) });
      const list = await r.json();
      target = list.find((x) => x.type === "page" && x.webSocketDebuggerUrl);
      if (target) break;
    } catch {
      /* retry */
    }
    await sleep(200);
  }
  if (!target) {
    killTree(proc);
    throw new Error("Chrome 调试端口未就绪 (port " + port + ")");
  }
  return { proc, profile, wsUrl: target.webSocketDebuggerUrl };
}

/* ---------------- 主流程 ---------------- */

let cdp = null;

async function evalx(expression) {
  const r = await cdp.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
    userGesture: true,
  });
  if (r.exceptionDetails) {
    const d = r.exceptionDetails;
    const msg =
      (d.exception && (d.exception.description || d.exception.value)) || d.text || "evaluate 异常";
    throw new Error("页面表达式执行失败: " + String(msg).slice(0, 400));
  }
  return r.result ? r.result.value : undefined;
}

async function waitFor(expression, timeout = 6000) {
  const t0 = Date.now();
  let last;
  while (Date.now() - t0 < timeout) {
    try {
      last = await evalx(expression);
    } catch {
      last = undefined;
    }
    if (last) return last;
    await sleep(150);
  }
  return last || false;
}

async function fresh(url, readyExpr, timeout = 10000) {
  await cdp.send("Page.navigate", { url: "about:blank" });
  await sleep(250);
  await cdp.send("Page.navigate", { url });
  await waitFor("document.readyState === 'complete'", 8000);
  if (readyExpr) await waitFor(readyExpr, timeout);
  await sleep(450);
}

async function waitStableScroll(maxMs = 4500) {
  const t0 = Date.now();
  let prev = -1;
  let stable = 0;
  let y = 0;
  while (Date.now() - t0 < maxMs) {
    y = await evalx("Math.round(window.scrollY)");
    if (y === prev) {
      stable++;
      if (stable >= 2) break;
    } else {
      stable = 0;
    }
    prev = y;
    await sleep(280);
  }
  return y;
}

async function shot(name) {
  const r = await cdp.send("Page.captureScreenshot", { format: "png", fromSurface: true });
  const rel = "tools/_shots/" + name;
  writeFileSync(join(SHOTS, name), Buffer.from(r.data, "base64"));
  shotLog.push(rel);
  return rel;
}

async function main() {
  mkdirSync(SHOTS, { recursive: true });
  const ownServer = await ensureServer();
  if (!existsSync(CHROME)) throw new Error("未找到 Chrome: " + CHROME);
  const chrome = await launchChrome();
  cdp = new CDP(chrome.wsUrl);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Log.enable");
  await cdp.send("Network.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: VIEW_W,
    height: VIEW_H,
    deviceScaleFactor: 1,
    mobile: false,
  });

  let mark = 0;
  let ev;

  try {
    /* ======================= 1. 首页 ======================= */
    mark = cdp.events.length;
    await fresh(
      BASE + "#/",
      "document.querySelectorAll('#home-char-grid .roster-item').length === 133 && !!document.querySelector('#home-build-body .build-panel')"
    );
    await waitFor("document.querySelectorAll('#home-map img.leaflet-tile').length > 0", 6000);
    await sleep(1400);
    await evalx("window.scrollTo(0, 0); 1");
    await sleep(350);
    await shot("verify-home.png");

    const homeInfo = await evalx(`(() => {
      const qa = (s) => Array.from(document.querySelectorAll(s));
      const map = document.getElementById('home-map');
      const tiles = qa('#home-map img.leaflet-tile');
      const roster = qa('#home-char-grid .roster-item');
      const body = document.getElementById('home-build-body');
      const sel = document.getElementById('home-build-char');
      const txt = body ? body.innerText.split(/\\s+/).join(' ') : '';
      const slots = ['生之花','死之羽','时之沙','空之杯','理之冠'];
      return {
        hash: location.hash,
        activePages: qa('.page.active').map((p) => p.id),
        navActive: qa('.nav-link.active').map((a) => a.dataset.page),
        hasMap: !!map,
        mapLeaflet: !!(map && map.classList.contains('leaflet-container')),
        mapH: map ? Math.round(map.getBoundingClientRect().height) : 0,
        tiles: tiles.length,
        tilesLoaded: tiles.filter((i) => i.complete && i.naturalWidth > 0).length,
        roster: roster.length,
        rosterUnique: new Set(roster.map((r) => r.dataset.name)).size,
        rosterVisible: roster.filter((r) => getComputedStyle(r).display !== 'none').length,
        gridNames: roster.slice(0, 6).map((r) => r.dataset.name),
        hasBuildBody: !!body,
        buildPanel: !!(body && body.querySelector('.build-panel')),
        buildChar: sel ? sel.value : null,
        buildOptionCount: sel ? sel.options.length : 0,
        buildTxt: txt.slice(0, 220),
        buildLen: txt.length,
        slotsFound: slots.filter((s) => txt.indexOf(s) !== -1),
        buildHead: body && body.querySelector('.build-head') ? body.querySelector('.build-head').innerText.split(/\\s+/).join(' ').slice(0, 140) : '',
        docScrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
      };
    })()`);

    const expected = await evalx(`(() => {
      const all = CHARACTERS;
      const byEl = {};
      all.forEach((c) => { byEl[c.element] = (byEl[c.element] || 0) + 1; });
      return { total: all.length, byEl, names: all.map((c) => c.name) };
    })()`);

    // 懒加载头像：先滚到角色列表，再整段滚一遍触发全部加载
    await evalx("document.getElementById('home-roster-section').scrollIntoView({ block: 'start' }); 1");
    await sleep(800);
    const avPartial = await evalx(`(() => {
      const imgs = Array.from(document.querySelectorAll('#home-char-grid .roster-item img'));
      return { total: imgs.length, loaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length };
    })()`);
    await evalx(`(async () => {
      const grid = document.getElementById('home-char-grid');
      const rect = grid.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const h = rect.height;
      const step = Math.max(300, Math.floor(window.innerHeight * 0.8));
      for (let y = top - 100; y <= top + h + 100; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 130));
      }
      await new Promise((r) => setTimeout(r, 1000));
      return Math.round(window.scrollY);
    })()`);
    const avatarInfo = await evalx(`(() => {
      const imgs = Array.from(document.querySelectorAll('#home-char-grid .roster-item img'));
      const loaded = imgs.filter((i) => i.complete && i.naturalWidth > 0);
      const broken = imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      const fallbacksShown = Array.from(document.querySelectorAll('#home-char-grid .roster-avatar-fallback')).filter((f) => getComputedStyle(f).display !== 'none').length;
      return { total: imgs.length, loaded: loaded.length, broken: broken.slice(0, 10), srcs: imgs.map((i) => i.getAttribute('src')), fallbacksShown };
    })()`);
    const missingAvatarFiles = avatarInfo.srcs.filter((s) => !s || !existsSync(join(ROOT, s)));
    await evalx("document.getElementById('home-roster-section').scrollIntoView({ block: 'start' }); 1");
    await sleep(400);
    await shot("verify-home-roster.png");
    ev = analyze(cdp.events.slice(mark));

    check(
      "H-ROUTE",
      homeInfo.activePages.join(",") === "page-home" && homeInfo.navActive.includes("home") && homeInfo.hash === "#/",
      `activePages=${json(homeInfo.activePages)} navActive=${json(homeInfo.navActive)} hash=${homeInfo.hash}`
    );
    check(
      "H-MAP",
      homeInfo.hasMap && homeInfo.mapLeaflet && homeInfo.tiles > 0 && homeInfo.tilesLoaded > 0 && homeInfo.mapH >= 200,
      `#home-map leaflet=${homeInfo.mapLeaflet} 高度=${homeInfo.mapH}px 瓦片 img=${homeInfo.tiles} 已加载=${homeInfo.tilesLoaded}`
    );
    check(
      "H-ROSTER",
      homeInfo.roster === 133 && homeInfo.rosterUnique === 133 && expected.total === 133 && homeInfo.rosterVisible === 133,
      `.roster-item=${homeInfo.roster} 唯一名=${homeInfo.rosterUnique} CHARACTERS.length=${expected.total} 可见=${homeInfo.rosterVisible} 前6=${json(homeInfo.gridNames)}`
    );
    const requiredNew = ["莫娜", "达妮卡", "安娜丝塔夏", "旅行者（冰）", "旅行者（无）", "奇偶"];
    const missingNew = requiredNew.filter((n) => expected.names.indexOf(n) === -1);
    check(
      "H-ROSTER-COMPLETE",
      expected.total === 133 && missingNew.length === 0,
      `CHARACTERS=${expected.total} 必含角色(莫娜/达妮卡/安娜丝塔夏/旅行者冰/旅行者无/奇偶) 缺失=${json(missingNew)}`
    );
    check(
      "H-AVATAR-FILES",
      avatarInfo.srcs.length === 133 && missingAvatarFiles.length === 0,
      `头像 img=${avatarInfo.srcs.length} 磁盘文件缺失=${missingAvatarFiles.length}${missingAvatarFiles.length ? " 例:" + missingAvatarFiles.slice(0, 3).join(",") : ""}`
    );
    check(
      "H-AVATAR-LOAD",
      avatarInfo.loaded === avatarInfo.total && avatarInfo.fallbacksShown === 0 && avatarInfo.broken.length === 0,
      `滚动首屏后已加载 ${avPartial.loaded}/${avPartial.total}；滚完整列表后 naturalWidth>0=${avatarInfo.loaded}/${avatarInfo.total} broken=${avatarInfo.broken.length} 文字回退显示=${avatarInfo.fallbacksShown}`
    );
    check(
      "H-BUILD-DEFAULT",
      homeInfo.hasBuildBody &&
        homeInfo.buildPanel &&
        homeInfo.buildChar === "胡桃" &&
        homeInfo.buildOptionCount === 133 &&
        homeInfo.slotsFound.length === 5 &&
        homeInfo.buildTxt.indexOf("胡桃") !== -1,
      `select=${homeInfo.buildChar} 选项数=${homeInfo.buildOptionCount} .build-panel=${homeInfo.buildPanel} 五件位=${json(homeInfo.slotsFound)} 文本长度=${homeInfo.buildLen} 头部="${homeInfo.buildHead}"`
    );
    check("H-CONSOLE", evClean(ev), evEvidence(ev));
    evNote("H", ev);

    /* ======================= 2. 首页交互 ======================= */
    mark = cdp.events.length;

    // 2.1 搜索「胡桃」
    await evalx(`(() => {
      const input = document.getElementById('home-char-search');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(input, '胡桃');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      return input.value;
    })()`);
    await sleep(350);
    const searchInfo = await evalx(`(() => {
      const roster = Array.from(document.querySelectorAll('#home-char-grid .roster-item'));
      const visible = roster.filter((r) => !r.hidden && getComputedStyle(r).display !== 'none');
      const desc = document.getElementById('home-roster-desc');
      const empty = document.getElementById('home-roster-empty');
      return {
        total: roster.length,
        visible: visible.length,
        names: visible.map((r) => r.dataset.name),
        desc: desc ? desc.textContent : '',
        emptyHidden: empty ? empty.classList.contains('hidden') : null,
        emptyText: empty ? empty.textContent : '',
      };
    })()`);
    await evalx("document.getElementById('home-roster-section').scrollIntoView({ block: 'start' }); 1");
    await sleep(350);
    await shot("verify-home-search.png");
    check(
      "H-SEARCH",
      searchInfo.visible === 1 &&
        searchInfo.names[0] === "胡桃" &&
        searchInfo.total === 133 &&
        searchInfo.desc.indexOf("当前显示 1 名") !== -1 &&
        searchInfo.emptyHidden === true,
      `输入"胡桃"后可见=${searchInfo.visible}/${searchInfo.total} names=${json(searchInfo.names)} desc="${searchInfo.desc}" emptyHidden=${searchInfo.emptyHidden}`
    );

    // 2.2 清空搜索
    await evalx(`(() => {
      const input = document.getElementById('home-char-search');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(input, '');
      input.dispatchEvent(new Event('input', { bubbles: true }));
      return 1;
    })()`);
    await sleep(350);
    const clearedInfo = await evalx(`(() => {
      const roster = Array.from(document.querySelectorAll('#home-char-grid .roster-item'));
      const visible = roster.filter((r) => !r.hidden && getComputedStyle(r).display !== 'none');
      return { visible: visible.length, desc: document.getElementById('home-roster-desc').textContent, emptyHidden: document.getElementById('home-roster-empty').classList.contains('hidden') };
    })()`);
    check(
      "H-SEARCH-CLEAR",
      clearedInfo.visible === 133 && clearedInfo.desc.indexOf("当前显示 133 名") !== -1,
      `清空后可见=${clearedInfo.visible} desc="${clearedInfo.desc}" emptyHidden=${clearedInfo.emptyHidden}`
    );

    // 2.3 元素 chip 过滤：火
    const fireExpected = expected.byEl["火"] || 0;
    const fireClick = await evalx(`(() => {
      const btn = document.querySelector('#home-char-filters .chip[data-element="火"]');
      if (!btn) return 'no-chip';
      btn.click();
      return 'clicked';
    })()`);
    await sleep(400);
    const chipInfo = await evalx(`(() => {
      const roster = Array.from(document.querySelectorAll('#home-char-grid .roster-item'));
      const visible = roster.filter((r) => !r.hidden && getComputedStyle(r).display !== 'none');
      const chips = Array.from(document.querySelectorAll('#home-char-filters .chip'));
      const active = chips.filter((c) => c.classList.contains('active')).map((c) => c.getAttribute('data-element'));
      return {
        visible: visible.length,
        allFire: visible.length > 0 && visible.every((r) => r.dataset.element === '火'),
        names: visible.map((r) => r.dataset.name),
        active,
        chipCount: chips.length,
        chipLabels: chips.map((c) => c.textContent),
        desc: document.getElementById('home-roster-desc').textContent,
        emptyHidden: document.getElementById('home-roster-empty').classList.contains('hidden'),
      };
    })()`);
    await evalx("document.getElementById('home-roster-section').scrollIntoView({ block: 'start' }); 1");
    await sleep(300);
    await shot("verify-home-filter.png");
    check(
      "H-CHIP-FIRE",
      fireClick === "clicked" &&
        fireExpected > 0 &&
        chipInfo.visible === fireExpected &&
        chipInfo.allFire &&
        chipInfo.active.length === 1 &&
        chipInfo.active[0] === "火" &&
        chipInfo.desc.indexOf("当前显示 " + fireExpected + " 名") !== -1 &&
        chipInfo.emptyHidden === true,
      `chip 火 click=${fireClick} 可见=${chipInfo.visible} 期望(CHARACTERS.火)=${fireExpected} 全为火=${chipInfo.allFire} active=${json(chipInfo.active)} chips=${json(chipInfo.chipLabels)} desc="${chipInfo.desc}" names=${json(chipInfo.names)}`
    );

    // 2.4 重置 chip 全部
    await evalx(`(() => {
      const btn = document.querySelector('#home-char-filters .chip[data-element=""]');
      if (!btn) return 'no-chip';
      btn.click();
      return 'clicked';
    })()`);
    await sleep(350);
    const chipReset = await evalx(`(() => {
      const roster = Array.from(document.querySelectorAll('#home-char-grid .roster-item'));
      const visible = roster.filter((r) => !r.hidden && getComputedStyle(r).display !== 'none');
      return {
        visible: visible.length,
        active: Array.from(document.querySelectorAll('#home-char-filters .chip.active')).map((c) => c.getAttribute('data-element')),
        desc: document.getElementById('home-roster-desc').textContent,
      };
    })()`);
    check(
      "H-CHIP-RESET",
      chipReset.visible === 133 && chipReset.active.length === 1 && chipReset.active[0] === "",
      `点"全部"后可见=${chipReset.visible} active=${json(chipReset.active)} desc="${chipReset.desc}"`
    );

    // 2.5 #home-build-char 切换为 钟离
    const buildBefore = await evalx(`(() => {
      const body = document.getElementById('home-build-body');
      const sel = document.getElementById('home-build-char');
      return { text: body.innerText.split(/\\s+/).join(' '), sel: sel.value, hash: location.hash, len: body.innerText.length };
    })()`);
    const switchRes = await evalx(`(() => {
      const sel = document.getElementById('home-build-char');
      const opt = Array.from(sel.options).find((o) => o.value === '钟离');
      if (!opt) return 'no-option';
      const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set;
      setter.call(sel, '钟离');
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      return sel.value;
    })()`);
    await sleep(450);
    const buildAfter = await evalx(`(() => {
      const body = document.getElementById('home-build-body');
      const sel = document.getElementById('home-build-char');
      const txt = body.innerText.split(/\\s+/).join(' ');
      const slots = ['生之花','死之羽','时之沙','空之杯','理之冠'];
      return {
        text: txt,
        sel: sel.value,
        hash: location.hash,
        len: body.innerText.length,
        hasPanel: !!body.querySelector('.build-panel'),
        slotsFound: slots.filter((s) => txt.indexOf(s) !== -1),
        buildHead: body.querySelector('.build-head') ? body.querySelector('.build-head').innerText.split(/\\s+/).join(' ').slice(0, 140) : '',
        hasZhongli: txt.indexOf('钟离') !== -1,
        stillHutaoHead: txt.slice(0, 80).indexOf('胡桃') !== -1,
      };
    })()`);
    await evalx("document.getElementById('home-build-section').scrollIntoView({ block: 'start' }); 1");
    await sleep(350);
    await shot("verify-home-build.png");
    const headChanged = buildBefore.text.slice(0, 120) !== buildAfter.text.slice(0, 120);
    check(
      "H-BUILD-SWITCH",
      switchRes === "钟离" &&
        buildAfter.sel === "钟离" &&
        buildAfter.hasPanel &&
        buildAfter.hasZhongli &&
        buildAfter.slotsFound.length === 5 &&
        buildAfter.text !== buildBefore.text &&
        headChanged &&
        buildAfter.hash === buildBefore.hash &&
        buildBefore.hash === "#/",
      `切换 ${buildBefore.sel} -> ${buildAfter.sel}（select.value=${json(switchRes)}） 文本变化=${buildAfter.text !== buildBefore.text} 长度 ${buildBefore.len}->${buildAfter.len} 头部 "${buildBefore.text.slice(0, 40)}..." -> "${buildAfter.buildHead}" 含钟离=${buildAfter.hasZhongli} 五件位=${json(buildAfter.slotsFound)} hash 保持=${buildAfter.hash}`
    );
    ev = analyze(cdp.events.slice(mark));
    check("H-INTERACT-CONSOLE", evClean(ev), evEvidence(ev));
    evNote("H-interact", ev);

    /* ======================= 3. 角色培养页 ======================= */
    mark = cdp.events.length;
    await fresh(BASE + "#/chars", "document.querySelectorAll('#char-grid .char-card').length === 133");
    await sleep(800);
    await evalx("window.scrollTo(0, 0); 1");
    await sleep(250);
    const charsInfo = await evalx(`(() => {
      const qa = (s) => Array.from(document.querySelectorAll(s));
      const cards = qa('#char-grid .char-card');
      const imgs = qa('#char-grid .char-card img.cc-avatar');
      return {
        hash: location.hash,
        activePages: qa('.page.active').map((p) => p.id),
        navActive: qa('.nav-link.active').map((a) => a.dataset.page),
        cards: cards.length,
        unique: new Set(cards.map((c) => c.dataset.name)).size,
        first5: cards.slice(0, 5).map((c) => c.dataset.name),
        cardImgs: imgs.length,
        cardImgsLoaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length,
        detailHidden: document.getElementById('char-detail').classList.contains('hidden'),
        searchExists: !!document.getElementById('char-search'),
        chipCount: qa('#char-element-filter .chip').length,
        roleOptions: qa('#char-role-filter option').length,
        bodyText: (document.getElementById('page-chars').innerText || '').split(/\\s+/).join(' ').slice(0, 120),
      };
    })()`);
    await shot("verify-chars.png");
    ev = analyze(cdp.events.slice(mark));
    check(
      "C-ROUTE-GRID",
      charsInfo.activePages.join(",") === "page-chars" &&
        charsInfo.cards === 133 &&
        charsInfo.unique === 133 &&
        charsInfo.searchExists &&
        charsInfo.chipCount >= 8 &&
        charsInfo.roleOptions === 5 &&
        charsInfo.detailHidden === true,
      `activePages=${json(charsInfo.activePages)} .char-card=${charsInfo.cards} 唯一名=${charsInfo.unique} 前5=${json(charsInfo.first5)} 元素chip=${charsInfo.chipCount} 定位选项=${charsInfo.roleOptions} detailHidden=${charsInfo.detailHidden} hash=${charsInfo.hash}`
    );
    check(
      "C-AVATAR",
      charsInfo.cardImgs === 133 && charsInfo.cardImgsLoaded >= 1,
      `首屏 .cc-avatar 已加载=${charsInfo.cardImgsLoaded}/${charsInfo.cardImgs}（其余为 loading=lazy 未进入视口）`
    );
    check("C-CONSOLE", evClean(ev), evEvidence(ev));
    evNote("C", ev);

    /* ======================= 4. 深链 #/chars?char=胡桃 ======================= */
    mark = cdp.events.length;
    await fresh(
      BASE + "#/chars?char=" + encodeURIComponent("胡桃"),
      "!document.getElementById('char-detail').classList.contains('hidden') && document.querySelectorAll('#char-grid .char-card').length === 133"
    );
    const detailScrollY = await waitStableScroll(5000);
    await waitFor(
      "(() => { const img = document.querySelector('#char-detail .cd-avatar'); return !!(img && img.complete && img.naturalWidth > 0); })()",
      3000
    );
    await sleep(300);
    const detailInfo = await evalx(`(() => {
      const qa = (s) => Array.from(document.querySelectorAll(s));
      const box = document.getElementById('char-detail');
      const txt = box ? box.innerText.split(/\\s+/).join(' ') : '';
      const slots = ['生之花','死之羽','时之沙','空之杯','理之冠'];
      const img = box ? box.querySelector('.cd-avatar') : null;
      const rect = box ? box.getBoundingClientRect() : null;
      const head = box ? box.querySelector('.cd-head') : null;
      const headR = head ? head.getBoundingClientRect() : null;
      const tb = document.querySelector('.topbar');
      const tbR = tb ? tb.getBoundingClientRect() : null;
      const closeBtn = box ? box.querySelector('.cd-close') : null;
      const cbR = closeBtn ? closeBtn.getBoundingClientRect() : null;
      const hitAt = (rr) => {
        if (!rr) return null;
        const cx = rr.left + rr.width / 2, cy = rr.top + rr.height / 2;
        if (cx < 0 || cy < 0 || cx > window.innerWidth || cy > window.innerHeight) return 'offscreen';
        const elAt = document.elementFromPoint(cx, cy);
        if (!elAt) return 'none';
        if (elAt.closest('.topbar')) return 'topbar';
        if (elAt.closest('#char-detail')) return 'char-detail';
        return elAt.tagName;
      };
      return {
        hash: location.hash,
        activePages: qa('.page.active').map((p) => p.id),
        navActive: qa('.nav-link.active').map((a) => a.dataset.page),
        detailHidden: box ? box.classList.contains('hidden') : null,
        detailHtmlLen: box ? box.innerHTML.length : 0,
        cdHead: head ? head.innerText.split(/\\s+/).join(' ').slice(0, 180) : '',
        avatarSrc: img ? img.getAttribute('src') : null,
        avatarLoaded: !!(img && img.complete && img.naturalWidth > 0),
        avatarNatural: img ? img.naturalWidth : 0,
        hasBuildPanel: !!(box && box.querySelector('.build-panel')),
        buildHeadCount: box ? box.querySelectorAll('.cd-build .build-head').length : -1,
        slotsFound: slots.filter((s) => txt.indexOf(s) !== -1),
        hasArtifacts: txt.indexOf('圣遗物') !== -1,
        hasWeapon: txt.indexOf('推荐武器') !== -1,
        hasTeam: txt.indexOf('推荐配队') !== -1,
        hasTips: txt.indexOf('培养提示') !== -1,
        closeBtn: !!(box && box.querySelector('.cd-close')),
        scrollY: Math.round(window.scrollY),
        detailTop: rect ? Math.round(rect.top) : null,
        detailH: rect ? Math.round(rect.height) : null,
        selectedCards: qa('#char-grid .char-card.selected').map((c) => c.dataset.name),
        gridCards: qa('#char-grid .char-card').length,
        txtSample: txt.slice(0, 200),
        topbarBottom: tbR ? Math.round(tbR.bottom) : null,
        headTop: headR ? Math.round(headR.top) : null,
        headBottom: headR ? Math.round(headR.bottom) : null,
        headOverlap: (tbR && headR) ? Math.round(Math.max(0, Math.min(headR.bottom, tbR.bottom) - Math.max(headR.top, tbR.top))) : null,
        closeTop: cbR ? Math.round(cbR.top) : null,
        closeBottom: cbR ? Math.round(cbR.bottom) : null,
        closeHit: hitAt(cbR),
      };
    })()`);
    await shot("verify-detail.png");
    ev = analyze(cdp.events.slice(mark));

    check(
      "D-ROUTE",
      detailInfo.activePages.join(",") === "page-chars" &&
        detailInfo.navActive.includes("chars") &&
        detailInfo.detailHidden === false,
      `activePages=${json(detailInfo.activePages)} navActive=${json(detailInfo.navActive)} #char-detail.hidden=${detailInfo.detailHidden} hash=${detailInfo.hash}`
    );
    check(
      "D-CONTENT",
      detailInfo.cdHead.indexOf("胡桃") !== -1 &&
        detailInfo.cdHead.indexOf("火") !== -1 &&
        detailInfo.avatarLoaded &&
        detailInfo.hasBuildPanel &&
        detailInfo.buildHeadCount === 0 &&
        detailInfo.slotsFound.length === 5 &&
        detailInfo.hasArtifacts &&
        detailInfo.hasWeapon &&
        detailInfo.hasTeam &&
        detailInfo.hasTips &&
        detailInfo.closeBtn,
      `cd-head="${detailInfo.cdHead}" 头像=${detailInfo.avatarSrc} naturalWidth=${detailInfo.avatarNatural} .build-panel=${detailInfo.hasBuildPanel} 重复build-head=${detailInfo.buildHeadCount} 五件位=${json(detailInfo.slotsFound)} 圣遗物=${detailInfo.hasArtifacts} 推荐武器=${detailInfo.hasWeapon} 推荐配队=${detailInfo.hasTeam} 培养提示=${detailInfo.hasTips} html长=${detailInfo.detailHtmlLen}`
    );
    check(
      "D-AUTOSCROLL",
      detailScrollY > 3000 && detailInfo.scrollY > 3000 && detailInfo.detailH >= 200,
      `深链打开后自动滚动到详情：scrollY=${detailInfo.scrollY}（稳定值 ${detailScrollY}） #char-detail rect.top=${detailInfo.detailTop} 高度=${detailInfo.detailH}`
    );
    check(
      "D-HEADER-VISIBLE",
      detailInfo.headOverlap === 0 && detailInfo.closeHit === "char-detail",
      `视口 1400x1200：详情 rect.top=${detailInfo.detailTop}（高 ${detailInfo.detailH}） .cd-head top=${detailInfo.headTop}~${detailInfo.headBottom} sticky 顶栏 bottom=${detailInfo.topbarBottom} → 与顶栏重叠=${detailInfo.headOverlap}px；关闭按钮 top=${detailInfo.closeTop}~${detailInfo.closeBottom} 中心点 elementFromPoint 命中=${detailInfo.closeHit}（期望 0 重叠且命中 char-detail；若被顶栏遮住则命中 topbar/offscreen）`
    );
    check(
      "D-SELECTED",
      detailInfo.selectedCards.length === 1 && detailInfo.selectedCards[0] === "胡桃" && detailInfo.gridCards === 133,
      `选中卡片=${json(detailInfo.selectedCards)} 网格卡片=${detailInfo.gridCards}`
    );
    check("D-CONSOLE", evClean(ev), evEvidence(ev));
    evNote("D", ev);

    // 4.1 关闭详情按钮
    const closeRes = await evalx(`(() => {
      const b = document.querySelector('#char-detail .cd-close');
      if (!b) return 'no-btn';
      b.click();
      return { hidden: document.getElementById('char-detail').classList.contains('hidden'), htmlLen: document.getElementById('char-detail').innerHTML.length, hash: location.hash };
    })()`);
    check(
      "D-CLOSE",
      closeRes && closeRes !== "no-btn" && closeRes.hidden === true && closeRes.htmlLen === 0 && closeRes.hash === "#/chars",
      `点击关闭后 hidden=${closeRes.hidden} innerHTML长=${closeRes.htmlLen} hash=${closeRes.hash}`
    );

    /* 4.2 点击卡片进入详情（1400x1200，检查头部是否同样被顶栏遮挡） */
    mark = cdp.events.length;
    await fresh(BASE + "#/chars", "document.querySelectorAll('#char-grid .char-card').length === 133");
    await evalx("window.scrollTo(0, 0); 1");
    await sleep(250);
    const clickedName = await evalx(`(() => {
      const c = document.querySelector('#char-grid .char-card');
      const name = c.dataset.name;
      c.click();
      return name;
    })()`);
    await waitFor("!document.getElementById('char-detail').classList.contains('hidden')", 3000);
    const clickY = await waitStableScroll(4500);
    await sleep(300);
    const clickInfo = await evalx(`(() => {
      const box = document.getElementById('char-detail');
      const r = box.getBoundingClientRect();
      const tb = document.querySelector('.topbar').getBoundingClientRect();
      const hd = box.querySelector('.cd-head');
      const hdr = hd ? hd.getBoundingClientRect() : null;
      const closeBtn = box.querySelector('.cd-close');
      const cb = closeBtn ? closeBtn.getBoundingClientRect() : null;
      const hitAt = (rr) => {
        if (!rr) return null;
        const cx = rr.left + rr.width / 2, cy = rr.top + rr.height / 2;
        if (cx < 0 || cy < 0 || cx > window.innerWidth || cy > window.innerHeight) return 'offscreen';
        const elAt = document.elementFromPoint(cx, cy);
        if (!elAt) return 'none';
        if (elAt.closest('.topbar')) return 'topbar';
        if (elAt.closest('#char-detail')) return 'char-detail';
        return elAt.tagName;
      };
      return {
        detailTop: Math.round(r.top), detailH: Math.round(r.height),
        topbarBottom: Math.round(tb.bottom),
        headTop: hdr ? Math.round(hdr.top) : null, headBottom: hdr ? Math.round(hdr.bottom) : null,
        headOverlap: hdr ? Math.round(Math.max(0, Math.min(hdr.bottom, tb.bottom) - Math.max(hdr.top, tb.top))) : null,
        closeTop: cb ? Math.round(cb.top) : null, closeBottom: cb ? Math.round(cb.bottom) : null,
        closeHit: hitAt(cb),
        scrollY: Math.round(window.scrollY), hash: location.hash,
        head: hd ? hd.innerText.split(/\\s+/).join(' ').slice(0, 90) : '',
      };
    })()`);
    await shot("verify-detail-click.png");
    ev = analyze(cdp.events.slice(mark));
    check(
      "C-CLICK-OPEN",
      clickInfo.hash.indexOf("#/chars?char=") === 0 &&
        clickInfo.detailH >= 200 &&
        clickInfo.scrollY > 300 &&
        clickInfo.head.indexOf(clickedName) !== -1,
      `在 #/chars（scrollY=0）点击第一张卡片「${clickedName}」→ hash=${clickInfo.hash} scrollY=${clickInfo.scrollY}（稳定 ${clickY}） 详情高=${clickInfo.detailH} 头部="${clickInfo.head}"`
    );
    check(
      "C-CLICK-HEADER-VISIBLE",
      clickInfo.headOverlap === 0 && clickInfo.closeHit === "char-detail",
      `视口 1400x1200 点击进入详情：rect.top=${clickInfo.detailTop} .cd-head top=${clickInfo.headTop}~${clickInfo.headBottom} 顶栏 bottom=${clickInfo.topbarBottom} 重叠=${clickInfo.headOverlap}px 关闭按钮 top=${clickInfo.closeTop}~${clickInfo.closeBottom} 命中=${clickInfo.closeHit}（期望 0 重叠且命中 char-detail）`
    );
    check("C-CLICK-CONSOLE", evClean(ev), evEvidence(ev));
    evNote("C-click", ev);

    /* 4.3 高视口基线（1400x1500，复现 lead 的 "rect.top≈130" 预期） */
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1400, height: 1500, deviceScaleFactor: 1, mobile: false });
    mark = cdp.events.length;
    await fresh(
      BASE + "#/chars?char=" + encodeURIComponent("胡桃"),
      "!document.getElementById('char-detail').classList.contains('hidden')"
    );
    const tallY = await waitStableScroll(5000);
    await sleep(300);
    const tallInfo = await evalx(`(() => {
      const box = document.getElementById('char-detail');
      const r = box.getBoundingClientRect();
      const tb = document.querySelector('.topbar').getBoundingClientRect();
      const hd = box.querySelector('.cd-head');
      const hdr = hd ? hd.getBoundingClientRect() : null;
      return {
        innerH: window.innerHeight, scrollY: Math.round(window.scrollY),
        detailTop: Math.round(r.top), detailBottom: Math.round(r.bottom), detailH: Math.round(r.height),
        topbarBottom: Math.round(tb.bottom), headTop: hdr ? Math.round(hdr.top) : null,
        headOverlap: hdr ? Math.round(Math.max(0, Math.min(hdr.bottom, tb.bottom) - Math.max(hdr.top, tb.top))) : null,
      };
    })()`);
    ev = analyze(cdp.events.slice(mark));
    check(
      "D-TALL-BASELINE",
      tallInfo.innerH === 1500 &&
        tallInfo.scrollY > 300 &&
        tallInfo.headOverlap === 0 &&
        tallInfo.detailTop >= tallInfo.topbarBottom &&
        tallInfo.detailTop <= 300,
      `视口 1400x1500（详情高 ${tallInfo.detailH} < 视口 1500）：scrollY=${tallInfo.scrollY}（稳定 ${tallY}） #char-detail rect.top=${tallInfo.detailTop}（lead 基线≈130） bottom=${tallInfo.detailBottom} 顶栏 bottom=${tallInfo.topbarBottom} 头部 top=${tallInfo.headTop} 重叠=${tallInfo.headOverlap}px`
    );
    check("D-TALL-CONSOLE", evClean(ev), evEvidence(ev));
    evNote("D-tall", ev);
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: VIEW_W, height: VIEW_H, deviceScaleFactor: 1, mobile: false });

    /* ======================= 5. 深链 #/chars?char=不存在 ======================= */
    mark = cdp.events.length;
    await fresh(
      BASE + "#/chars?char=" + encodeURIComponent("不存在"),
      "document.querySelectorAll('#char-grid .char-card').length === 133 && document.querySelectorAll('.page.active').length === 1"
    );
    await sleep(900);
    const missingInfo = await evalx(`(() => {
      const qa = (s) => Array.from(document.querySelectorAll(s));
      const box = document.getElementById('char-detail');
      return {
        hash: location.hash,
        activePages: qa('.page.active').map((p) => p.id),
        gridCards: qa('#char-grid .char-card').length,
        detailHidden: box.classList.contains('hidden'),
        detailHtmlLen: box.innerHTML.length,
        selected: qa('#char-grid .char-card.selected').length,
        scrollY: Math.round(window.scrollY),
        cardsVisible: qa('#char-grid .char-card').filter((c) => getComputedStyle(c).display !== 'none').length,
      };
    })()`);
    await shot("verify-chars-missing.png");
    ev = analyze(cdp.events.slice(mark));
    check(
      "M-SAFE",
      missingInfo.activePages.join(",") === "page-chars" &&
        missingInfo.gridCards === 133 &&
        missingInfo.cardsVisible === 133 &&
        missingInfo.detailHidden === true &&
        missingInfo.detailHtmlLen === 0 &&
        missingInfo.selected === 0,
      `activePages=${json(missingInfo.activePages)} .char-card=${missingInfo.gridCards} 可见=${missingInfo.cardsVisible} #char-detail.hidden=${missingInfo.detailHidden} html长=${missingInfo.detailHtmlLen} selected=${missingInfo.selected} scrollY=${missingInfo.scrollY} hash=${missingInfo.hash}`
    );
    check("M-CONSOLE", evClean(ev), evEvidence(ev));
    evNote("M", ev);

    /* ======================= 6. 地图页 ======================= */
    mark = cdp.events.length;
    await fresh(BASE + "#/map", "document.querySelectorAll('#page-map img.leaflet-tile').length > 0");
    await sleep(1600);
    const mapBefore = await evalx(`(() => {
      const qa = (s) => Array.from(document.querySelectorAll(s));
      const el = document.getElementById('teyvat-map');
      const tiles = qa('#teyvat-map img.leaflet-tile');
      const jumpBtns = qa('#page-map .region-jump button');
      return {
        hash: location.hash,
        activePages: qa('.page.active').map((p) => p.id),
        navActive: qa('.nav-link.active').map((a) => a.dataset.page),
        mapLeaflet: !!(el && el.classList.contains('leaflet-container')),
        mapH: el ? Math.round(el.getBoundingClientRect().height) : 0,
        tiles: tiles.length,
        tilesLoaded: tiles.filter((i) => i.complete && i.naturalWidth > 0).length,
        jumpBtns: jumpBtns.map((b) => b.textContent),
        jumpCount: jumpBtns.length,
        panelBefore: (document.getElementById('region-panel').innerText || '').split(/\\s+/).join(' ').slice(0, 80),
        hasHandle: !!(window.teyvatMap && window.teyvatMap.map),
        homeHandle: !!(window.homeMap && window.homeMap.map),
        mapsCount: window.GameMap ? window.GameMap.maps.length : -1,
        zoom: window.teyvatMap ? window.teyvatMap.map.getZoom() : null,
        center: window.teyvatMap ? [Math.round(window.teyvatMap.map.getCenter().lat), Math.round(window.teyvatMap.map.getCenter().lng)] : null,
        tilesVersioned: tiles.length > 0 && tiles.every((i) => (i.getAttribute('src') || '').indexOf('?v=') !== -1),
      };
    })()`);

    const clickRes = await evalx(`(() => {
      const b = document.querySelector('#page-map .region-jump button[data-region="mondstadt"]');
      if (!b) return 'no-btn';
      b.click();
      return 'clicked:' + b.textContent;
    })()`);
    await sleep(1700);
    await evalx("window.scrollTo(0, 0); 1");
    await sleep(250);
    const mapAfter = await evalx(`(() => {
      const qa = (s) => Array.from(document.querySelectorAll(s));
      const panel = document.getElementById('region-panel');
      const txt = panel ? panel.innerText.split(/\\s+/).join(' ') : '';
      const tiles = qa('#page-map img.leaflet-tile');
      const active = qa('#page-map .region-jump button.active').map((b) => b.textContent);
      const h = window.teyvatMap;
      return {
        panelText: txt.slice(0, 240),
        panelLen: txt.length,
        hasMond: txt.indexOf('蒙德') !== -1,
        hasSpec: txt.indexOf('地区特产') !== -1,
        hasBoss: txt.indexOf('区域 BOSS') !== -1,
        hasDomain: txt.indexOf('主要秘境') !== -1,
        liCount: panel ? panel.querySelectorAll('li').length : 0,
        activeJump: active,
        selected: h ? h.getSelected() : null,
        zoom: h ? h.map.getZoom() : null,
        center: h ? [Math.round(h.map.getCenter().lat), Math.round(h.map.getCenter().lng)] : null,
        tiles: tiles.length,
        tilesLoaded: tiles.filter((i) => i.complete && i.naturalWidth > 0).length,
        tilesVersioned: tiles.length > 0 && tiles.every((i) => (i.getAttribute('src') || '').indexOf('?v=') !== -1),
      };
    })()`);
    await shot("verify-map.png");
    // 逐个点击地区跳转：地图中心必须落到对应区域范围内，且该区域瓦片全部加载成功
    const jumpAll = await evalx(`(async () => {
      const h = window.teyvatMap;
      const btns = Array.from(document.querySelectorAll('#page-map .region-jump button'));
      const out = [];
      for (const b of btns) {
        const moved = new Promise((resolve) => {
          const timer = setTimeout(resolve, 2500);
          h.map.once('moveend', () => { clearTimeout(timer); resolve(); });
        });
        b.click();
        await moved;
        const t0 = Date.now();
        let imgs = [];
        while (Date.now() - t0 < 3000) {
          await new Promise((r) => setTimeout(r, 120));
          imgs = Array.from(document.querySelectorAll('#page-map img.leaflet-tile'));
          if (imgs.length && imgs.every((i) => i.complete && i.naturalWidth > 0)) break;
        }
        const id = b.dataset.region;
        const bounds = h.layers[id].getBounds();
        const c = h.map.getCenter();
        out.push({
          id,
          center: [Math.round(c.lat), Math.round(c.lng)],
          zoom: h.map.getZoom(),
          inBounds: c.lat >= bounds.getSouth() - 1 && c.lat <= bounds.getNorth() + 1 && c.lng >= bounds.getWest() - 1 && c.lng <= bounds.getEast() + 1,
          tiles: imgs.length,
          loaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length,
        });
      }
      return out;
    })()`);
    const polyRes = await evalx(`(() => {
      const h = window.teyvatMap;
      if (!h || !h.layers || !h.layers.liyue) return { err: 'no-layer' };
      h.layers.liyue.fire('click');
      const panel = document.getElementById('region-panel');
      const txt = panel ? panel.innerText.split(/\\s+/).join(' ') : '';
      return {
        selected: h.getSelected(),
        hasLiyue: txt.indexOf('璃月') !== -1,
        hasSpec: txt.indexOf('地区特产') !== -1,
        active: Array.from(document.querySelectorAll('#page-map .region-jump button.active')).map((b) => b.textContent),
        zoom: h.map.getZoom(),
      };
    })()`);
    await sleep(700);
    ev = analyze(cdp.events.slice(mark));

    check(
      "MAP-ROUTE-INIT",
      mapBefore.activePages.join(",") === "page-map" &&
        mapBefore.navActive.includes("map") &&
        mapBefore.hasHandle &&
        mapBefore.homeHandle &&
        mapBefore.mapsCount === 2,
      `activePages=${json(mapBefore.activePages)} navActive=${json(mapBefore.navActive)} teyvatMap=${mapBefore.hasHandle} homeMap=${mapBefore.homeHandle} GameMap.maps=${mapBefore.mapsCount} 初始zoom=${mapBefore.zoom} 初始center=${json(mapBefore.center)} 跳转按钮=${json(mapBefore.jumpBtns)} 面板初始="${mapBefore.panelBefore}"`
    );
    check(
      "MAP-TILES",
      mapBefore.mapLeaflet && mapBefore.mapH >= 200 && mapBefore.tiles > 0 && mapBefore.tilesLoaded > 0 && mapBefore.tilesVersioned && mapBefore.center[0] === 0 && mapBefore.center[1] === 0,
      `#teyvat-map leaflet=${mapBefore.mapLeaflet} 高度=${mapBefore.mapH}px 瓦片 img=${mapBefore.tiles} 已加载=${mapBefore.tilesLoaded} 带版本号=${mapBefore.tilesVersioned} 初始center=${json(mapBefore.center)}`
    );
    check(
      "MAP-JUMP-CLICK",
      clickRes === "clicked:蒙德" &&
        mapAfter.hasMond &&
        mapAfter.hasSpec &&
        mapAfter.hasBoss &&
        mapAfter.hasDomain &&
        mapAfter.liCount >= 3 &&
        mapAfter.activeJump.length === 1 &&
        mapAfter.activeJump[0] === "蒙德" &&
        mapAfter.selected === "mondstadt" &&
        mapAfter.center[0] > -3200 && mapAfter.center[0] < 306 && mapAfter.center[1] > -967 && mapAfter.center[1] < 2273 &&
        mapAfter.tilesLoaded === mapAfter.tiles && mapAfter.tilesVersioned,
      `点击 ${clickRes} 后：selected=${mapAfter.selected} activeJump=${json(mapAfter.activeJump)} 面板文本长度=${mapAfter.panelLen} li=${mapAfter.liCount} 特产=${mapAfter.hasSpec} BOSS=${mapAfter.hasBoss} 秘境=${mapAfter.hasDomain} zoom ${mapBefore.zoom}->${mapAfter.zoom} center=${json(mapAfter.center)}（应落在蒙德多边形内） 瓦片=${mapAfter.tilesLoaded}/${mapAfter.tiles} 文本="${mapAfter.panelText}"`
    );
    check(
      "MAP-JUMP-ALL",
      Array.isArray(jumpAll) && jumpAll.length === 10 && jumpAll.every((r) => r.inBounds && r.tiles > 0 && r.loaded === r.tiles && r.zoom >= 4),
      jumpAll.map((r) => `${r.id}:center=${json(r.center)}/z${r.zoom}/tiles=${r.loaded}/${r.tiles}/inBounds=${r.inBounds}`).join(" ")
    );
    check(
      "MAP-POLYGON-CLICK",
      !polyRes.err && polyRes.selected === "liyue" && polyRes.hasLiyue && polyRes.hasSpec && polyRes.active.includes("璃月"),
      `teyvatMap.layers.liyue.fire('click') 后：selected=${polyRes.selected} 面板含璃月=${polyRes.hasLiyue} 含特产=${polyRes.hasSpec} active=${json(polyRes.active)}`
    );
    check("MAP-CONSOLE", evClean(ev), evEvidence(ev));
    evNote("MAP", ev);

    /* ======================= 7. 账号信息页 ======================= */
    mark = cdp.events.length;
    await fresh(
      BASE + "#/account",
      "!!document.getElementById('page-account') && document.getElementById('page-account').classList.contains('active')"
    );
    await sleep(500);
    const acctInfo = await evalx(`(() => {
      const qa = (s) => Array.from(document.querySelectorAll(s));
      const p = document.getElementById('page-account');
      return {
        hash: location.hash,
        activePages: qa('.page.active').map((x) => x.id),
        navActive: qa('.nav-link.active').map((a) => a.dataset.page),
        uid: !!document.getElementById('acct-uid'),
        cookie: !!document.getElementById('acct-cookie'),
        submit: !!document.getElementById('acct-submit'),
        clearBtn: !!document.getElementById('acct-clear'),
        result: !!document.getElementById('account-result'),
        text: p.innerText.split(/\\s+/).join(' ').slice(0, 180),
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
      };
    })()`);
    const acctInvalid = await evalx(`(() => {
      const uid = document.getElementById('acct-uid');
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(uid, 'abc');
      uid.dispatchEvent(new Event('input', { bubbles: true }));
      document.getElementById('acct-submit').click();
      return new Promise((resolve) => setTimeout(() => resolve({
        text: document.getElementById('account-result').innerText.split(/\\s+/).join(' '),
        btnDisabled: document.getElementById('acct-submit').disabled,
      }), 300));
    })()`);
    const acctCleared = await evalx(`(() => {
      document.getElementById('acct-clear').click();
      return { uid: document.getElementById('acct-uid').value, resultLen: document.getElementById('account-result').innerHTML.length };
    })()`);
    await sleep(250);
    await evalx("window.scrollTo(0, 0); 1");
    await sleep(200);
    await shot("verify-account.png");
    ev = analyze(cdp.events.slice(mark));

    check(
      "A-ROUTE-RENDER",
      acctInfo.activePages.join(",") === "page-account" &&
        acctInfo.navActive.includes("account") &&
        acctInfo.uid &&
        acctInfo.cookie &&
        acctInfo.submit &&
        acctInfo.clearBtn &&
        acctInfo.result &&
        acctInfo.text.indexOf("米游社账号信息") !== -1,
      `activePages=${json(acctInfo.activePages)} navActive=${json(acctInfo.navActive)} 表单元素 uid=${acctInfo.uid} cookie=${acctInfo.cookie} submit=${acctInfo.submit} clear=${acctInfo.clearBtn} result=${acctInfo.result} 文本="${acctInfo.text}"`
    );
    check(
      "A-INVALID-UID",
      acctInvalid.text.indexOf("请输入 6-12 位数字") !== -1 && acctInvalid.btnDisabled === false,
      `输入"abc"点查询：提示="${acctInvalid.text}" 按钮恢复可用=${!acctInvalid.btnDisabled}`
    );
    check(
      "A-CLEAR",
      acctCleared.uid === "" && acctCleared.resultLen === 0,
      `点清空后 uid="${acctCleared.uid}" #account-result innerHTML 长度=${acctCleared.resultLen}`
    );
    check("A-CONSOLE", evClean(ev), evEvidence(ev));
    evNote("A", ev);

    /* ======================= 8. 移动端 390x844 ======================= */
    mark = cdp.events.length;
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await fresh(BASE + "#/", "document.querySelectorAll('#home-char-grid .roster-item').length === 133");
    await waitFor("document.querySelectorAll('#home-map img.leaflet-tile').length > 0", 6000);
    await sleep(1200);
    await evalx("window.scrollTo(0, 0); 1");
    await sleep(350);
    const mobileInfo = await evalx(`(() => {
      const qa = (s) => Array.from(document.querySelectorAll(s));
      const vw = window.innerWidth;
      const scrollW = document.documentElement.scrollWidth;
      const bodyW = document.body.scrollWidth;
      const offenders = [];
      const clipped = (el) => {
        let n = el.parentElement;
        while (n && n !== document.documentElement) {
          const s = getComputedStyle(n);
          if (s.overflowX === 'hidden' || s.overflowX === 'clip' || s.overflowX === 'auto' || s.overflowX === 'scroll') return true;
          n = n.parentElement;
        }
        return false;
      };
      qa('body *').forEach((el) => {
        if (el.closest('.leaflet-container')) return;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.right > vw + 1 && !clipped(el)) {
          const cls = el.className && typeof el.className === 'string' ? '.' + el.className.split(/\\s+/).filter(Boolean).slice(0, 2).join('.') : '';
          offenders.push(el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + cls + ' right=' + Math.round(r.right));
        }
      });
      const roster = qa('#home-char-grid .roster-item');
      const body = document.getElementById('home-build-body');
      const txt = body ? body.innerText.split(/\\s+/).join(' ') : '';
      const slots = ['生之花','死之羽','时之沙','空之杯','理之冠'];
      const tileEls = qa('#home-map img.leaflet-tile');
      const topbar = document.querySelector('.topbar');
      return {
        innerW: vw,
        innerH: window.innerHeight,
        scrollW,
        bodyW,
        scrollX: window.scrollX,
        offenders: offenders.slice(0, 10),
        offenderCount: offenders.length,
        roster: roster.length,
        rosterCols: (() => { const r = document.getElementById('home-char-grid').getBoundingClientRect(); return Math.round(r.width); })(),
        buildPanel: !!(body && body.querySelector('.build-panel')),
        slotsFound: slots.filter((s) => txt.indexOf(s) !== -1),
        mapLeaflet: document.getElementById('home-map').classList.contains('leaflet-container'),
        tiles: tileEls.length,
        tilesLoaded: tileEls.filter((i) => i.complete && i.naturalWidth > 0).length,
        topbar: topbar ? { right: Math.round(topbar.getBoundingClientRect().right), width: Math.round(topbar.getBoundingClientRect().width) } : null,
      };
    })()`);
    await shot("verify-mobile.png");
    // 8.1 移动端深链详情：检查详情头部是否被移动端（纵向）顶栏遮挡
    await evalx(`location.hash = '#/chars?char=' + encodeURIComponent('胡桃'); 1`);
    await waitFor("!document.getElementById('char-detail').classList.contains('hidden')", 4000);
    await sleep(1700);
    const mobileDetail = await evalx(`(() => {
      const qa = (s) => Array.from(document.querySelectorAll(s));
      const box = document.getElementById('char-detail');
      const r = box ? box.getBoundingClientRect() : null;
      const tb = document.querySelector('.topbar').getBoundingClientRect();
      const hd = box ? box.querySelector('.cd-head') : null;
      const hdr = hd ? hd.getBoundingClientRect() : null;
      const closeBtn = box ? box.querySelector('.cd-close') : null;
      const cb = closeBtn ? closeBtn.getBoundingClientRect() : null;
      const hitAt = (rr) => {
        if (!rr) return null;
        const cx = rr.left + rr.width / 2, cy = rr.top + rr.height / 2;
        if (cx < 0 || cy < 0 || cx > window.innerWidth || cy > window.innerHeight) return 'offscreen';
        const elAt = document.elementFromPoint(cx, cy);
        if (!elAt) return 'none';
        if (elAt.closest('.topbar')) return 'topbar';
        if (elAt.closest('#char-detail')) return 'char-detail';
        return elAt.tagName;
      };
      return {
        active: qa('.page.active').map((p) => p.id),
        detailHidden: box ? box.classList.contains('hidden') : null,
        scrollY: Math.round(window.scrollY),
        detailTop: r ? Math.round(r.top) : null, detailH: r ? Math.round(r.height) : null,
        topbarH: Math.round(tb.height), topbarBottom: Math.round(tb.bottom),
        headTop: hdr ? Math.round(hdr.top) : null, headBottom: hdr ? Math.round(hdr.bottom) : null,
        headOverlap: hdr ? Math.round(Math.max(0, Math.min(hdr.bottom, tb.bottom) - Math.max(hdr.top, tb.top))) : null,
        closeTop: cb ? Math.round(cb.top) : null, closeBottom: cb ? Math.round(cb.bottom) : null, closeHit: hitAt(cb),
        innerW: window.innerWidth, scrollW: document.documentElement.scrollWidth,
      };
    })()`);
    await shot("verify-mobile-detail.png");
    // 额外信息：其余页面在 390 宽度下是否横向溢出（非任务硬性项）
    const mobileExtra = {};
    for (const pair of [
      ["chars", "#/chars", 800],
      ["map", "#/map", 1000],
      ["account", "#/account", 500],
    ]) {
      await evalx(`location.hash = '${pair[1]}'; 1`);
      await sleep(pair[2]);
      mobileExtra[pair[0]] = await evalx(`({ active: Array.from(document.querySelectorAll('.page.active')).map((p) => p.id), innerW: window.innerWidth, scrollW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth, scrollX: window.scrollX })`);
    }
    ev = analyze(cdp.events.slice(mark));

    check(
      "MOBILE-OVERFLOW",
      mobileInfo.innerW === 390 &&
        mobileInfo.scrollW <= mobileInfo.innerW &&
        mobileInfo.bodyW <= mobileInfo.innerW &&
        mobileInfo.scrollX === 0 &&
        mobileInfo.offenderCount === 0,
      `390x844: innerWidth=${mobileInfo.innerW} innerHeight=${mobileInfo.innerH} documentElement.scrollWidth=${mobileInfo.scrollW} body.scrollWidth=${mobileInfo.bodyW} scrollX=${mobileInfo.scrollX} 未裁剪溢出元素=${mobileInfo.offenderCount}${mobileInfo.offenderCount ? " 例:" + json(mobileInfo.offenders.slice(0, 4)) : ""}`
    );
    check(
      "MOBILE-CONTENT",
      mobileInfo.roster === 133 &&
        mobileInfo.buildPanel &&
        mobileInfo.slotsFound.length === 5 &&
        mobileInfo.mapLeaflet &&
        mobileInfo.tiles > 0 &&
        mobileInfo.tilesLoaded > 0,
      `390x844 首页：roster=${mobileInfo.roster} .build-panel=${mobileInfo.buildPanel} 五件位=${json(mobileInfo.slotsFound)} 地图 leaflet=${mobileInfo.mapLeaflet} 瓦片=${mobileInfo.tilesLoaded}/${mobileInfo.tiles} 网格宽=${mobileInfo.rosterCols}px`
    );
    check("MOBILE-CONSOLE", evClean(ev), evEvidence(ev));
    evNote("MOBILE", ev);
    check(
      "MOBILE-DETAIL-HEADER",
      mobileDetail.active.join(",") === "page-chars" &&
        mobileDetail.detailHidden === false &&
        mobileDetail.headOverlap === 0 &&
        mobileDetail.closeHit === "char-detail" &&
        mobileDetail.scrollW <= mobileDetail.innerW,
      `390x844 深链 #/chars?char=胡桃：active=${json(mobileDetail.active)} scrollY=${mobileDetail.scrollY} 详情 rect.top=${mobileDetail.detailTop} 高=${mobileDetail.detailH} 顶栏高=${mobileDetail.topbarH} bottom=${mobileDetail.topbarBottom} 头部 top=${mobileDetail.headTop}~${mobileDetail.headBottom} 重叠=${mobileDetail.headOverlap}px 关闭按钮 top=${mobileDetail.closeTop}~${mobileDetail.closeBottom} 命中=${mobileDetail.closeHit} scrollW=${mobileDetail.scrollW}/innerW=${mobileDetail.innerW}`
    );
    const extraOver = Object.entries(mobileExtra).filter(([, v]) => v.scrollW > v.innerW || v.bodyW > v.innerW);
    note(
      "MOBILE-EXTRA",
      `390 宽度下其余页面横向溢出：${extraOver.length ? extraOver.map(([k, v]) => `${k}(scrollW=${v.scrollW},bodyW=${v.bodyW},innerW=${v.innerW})`).join("; ") : "无"}；明细=${json(mobileExtra)}`
    );

    await cdp.send("Emulation.clearDeviceMetricsOverride").catch(() => {});
  } finally {
    try {
      cdp && cdp.close();
    } catch {
      /* ignore */
    }
    killTree(chrome.proc);
    await sleep(300);
    try {
      rmSync(chrome.profile, { recursive: true, force: true });
    } catch {
      /* ignore */
    }
    if (ownServer) killTree(ownServer);
  }

  /* ======================= 汇总 ======================= */
  const pass = results.filter((r) => r.status === "PASS").length;
  const fail = results.filter((r) => r.status === "FAIL").length;
  console.log("\n================ SUMMARY ================");
  console.log(`PASS ${pass} / FAIL ${fail} / TOTAL ${results.length}`);
  if (fail) {
    console.log("--- 失败项 ---");
    results.filter((r) => r.status === "FAIL").forEach((r) => console.log(`  [FAIL] ${r.id} :: ${r.evidence}`));
  }
  console.log("--- 截图 ---");
  shotLog.forEach((p) => console.log("  " + p));
  const report = {
    timestamp: new Date().toISOString(),
    base: BASE,
    pass,
    fail,
    total: results.length,
    results,
    info: infoLog,
    shots: shotLog,
  };
  writeFileSync(join(SHOTS, "verify-report.json"), JSON.stringify(report, null, 2));
  console.log("报告：" + join(SHOTS, "verify-report.json"));
  await sleep(150);
  process.exit(fail > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error("[FATAL] " + (err && err.stack ? err.stack : err));
  process.exitCode = 1;
});
