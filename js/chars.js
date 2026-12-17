// 角色培养页：筛选、头像卡片、详情（头像 + 圣遗物装备配置）
(function () {
  "use strict";

  const state = { q: "", element: "", role: "" };

  function el(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function elementClass(element) {
    if (window.Guide && typeof window.Guide.elementClass === "function") return window.Guide.elementClass(element);
    return "element-" + (element || "");
  }

  // 头像：圆形 + 元素色描边 + 加载失败时退回文字头像（首字）
  function avatarHtml(c, wrapClass, imgClass) {
    const initial = esc((c.name || "?").charAt(0));
    const img = c.avatar
      ? '<img class="' + imgClass + '" src="' + esc(c.avatar) + '" alt="' + esc(c.name) + '" loading="lazy" decoding="async" ' +
        'onerror="this.style.display=\'none\';var f=this.nextElementSibling;if(f){f.style.display=\'flex\';}">'
      : "";
    return '<span class="' + wrapClass + " " + esc(elementClass(c.element)) + '">' + img +
      '<span class="' + wrapClass + '-fallback" aria-hidden="true">' + initial + "</span></span>";
  }

  function renderChips() {
    const box = el("char-element-filter");
    const elements = [...new Set(CHARACTERS.map((c) => c.element))];
    box.innerHTML = "";
    const all = document.createElement("button");
    all.type = "button";
    all.className = "chip" + (state.element === "" ? " active" : "");
    all.textContent = "全部元素";
    all.onclick = () => { state.element = ""; renderChips(); renderGrid(); };
    box.appendChild(all);
    elements.forEach((e) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip" + (state.element === e ? " active" : "");
      chip.textContent = e;
      chip.onclick = () => { state.element = e; renderChips(); renderGrid(); };
      box.appendChild(chip);
    });
  }

  function matches(c) {
    if (state.q && !c.name.includes(state.q)) return false;
    if (state.element && c.element !== state.element) return false;
    if (state.role && !(c.role || "").includes(state.role)) return false;
    return true;
  }

  function renderGrid() {
    const grid = el("char-grid");
    const list = CHARACTERS.filter(matches);
    if (!list.length) {
      grid.innerHTML = '<p class="msg msg-info">没有匹配的角色，换个筛选条件试试。</p>';
      return;
    }
    grid.innerHTML = list.map((c) =>
      '<div class="char-card" data-name="' + esc(c.name) + '" role="button" tabindex="0">' +
        avatarHtml(c, "cc-avatar-wrap", "cc-avatar") +
        '<p class="cc-name">' + esc(c.name) + "</p>" +
        '<div class="cc-meta">' +
          '<span class="' + esc(elementClass(c.element)) + '">' + esc(c.element) + "</span>" +
          "<span>" + esc(c.weaponType) + "</span>" +
          "<span>" + "★".repeat(c.rarity) + "</span>" +
          "<span>" + esc(c.role) + "</span>" +
        "</div>" +
        '<div class="cc-talents">天赋：' + esc(c.talents.join(" > ")) + "</div>" +
      "</div>"
    ).join("");
    grid.querySelectorAll(".char-card").forEach((card) => {
      const open = () => showDetail(card.dataset.name);
      card.onclick = open;
      card.onkeydown = (ev) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(); }
      };
    });
  }

  // 详情头部：头像 + 名称/定位 + 天赋升级优先级
  function headHtml(c) {
    return '<div class="cd-head">' +
        avatarHtml(c, "cd-avatar-wrap", "cd-avatar") +
        '<div class="cd-head-main">' +
          "<h3><span class=\"" + esc(elementClass(c.element)) + "\">" + esc(c.element) + "</span> " + esc(c.name) +
          ' <small>' + esc(c.weaponType) + " · " + "★".repeat(c.rarity) + " · " + esc(c.role) + "</small></h3>" +
          '<div class="cd-talent">天赋升级优先级：<b>' +
            c.talents.map((t, i) => (i ? '<span class="arrow">›</span>' : "") + esc(t)).join("") +
          "</b></div>" +
          '<div class="cd-note">' + esc(c.talentNote) + "</div>" +
        "</div>" +
      "</div>";
  }

  // 没有 Builds 引擎时的兜底详情（与原详情等价，并带头像）
  function legacyBody(c) {
    const weapons = c.weapons.map((w) => "<li><b>" + esc(w.name) + "</b> — " + esc(w.note) + "</li>").join("");
    const arts = c.artifacts.map((a) => "<li><b>" + esc(a.name) + "</b> — " + esc(a.note) + "</li>").join("");
    return headHtml(c) +
      '<div class="cd-grid">' +
        '<div class="cd-block"><h4>推荐武器</h4><ul>' + weapons + "</ul></div>" +
        '<div class="cd-block"><h4>推荐圣遗物</h4><ul>' + arts + "</ul></div>" +
      "</div>" +
      (c.mainStats ? '<div class="cd-grid">' +
        '<div class="cd-block"><h4>圣遗物主词条</h4><ul>' +
          "<li><b>时之沙：</b>" + esc(c.mainStats.sands) + "</li>" +
          "<li><b>空之杯：</b>" + esc(c.mainStats.goblet) + "</li>" +
          "<li><b>理之冠：</b>" + esc(c.mainStats.circlet) + "</li>" +
        "</ul></div>" +
        '<div class="cd-block"><h4>推荐配队</h4><ul>' +
          (c.teams || []).map((t) => "<li>" + esc(t) + "</li>").join("") +
        "</ul></div>" +
      "</div>" : "") +
      '<div class="cd-note"><b>培养建议：</b>' + esc(c.tip) + "</div>";
  }

  function buildBody(c) {
    const builds = window.Builds;
    if (builds && typeof builds.renderHtml === "function") {
      try {
        const html = builds.renderHtml(c);
        if (typeof html === "string" && html.replace(/\s+/g, "")) {
          // Builds.renderHtml 自带头部（.build-head，含头像/名称/定位）；详情页用自带头部，
          // showDetail 插入 DOM 后会移除 .cd-build .build-head，避免名称重复
          return headHtml(c) + '<div class="cd-build">' + html + "</div>";
        }
      } catch (err) {
        if (window.console && console.warn) console.warn("[chars] Builds.renderHtml 失败，使用兜底渲染：", err);
      }
    }
    return legacyBody(c);
  }

  let currentName = "";

  function setSelectedCard(name) {
    document.querySelectorAll("#char-grid .char-card").forEach((card) => {
      card.classList.toggle("selected", card.dataset.name === name);
    });
  }

  // 把详情滚到可视区：顶端对齐到 sticky 顶栏下方，而不是被顶栏遮挡。
  // 兼容：详情比视口高（顶对齐）、详情整体已在视口内（不动）、页面/详情尚不可见（跳过）。
  function scrollDetailIntoView() {
    const box = el("char-detail");
    if (!box || box.classList.contains("hidden")) return;
    if (box.getClientRects().length === 0) return;
    const topbar = document.querySelector(".topbar");
    const offset = (topbar ? topbar.getBoundingClientRect().height : 0) + 12;
    const rect = box.getBoundingClientRect();
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top >= offset - 4 && rect.bottom <= viewH + 4) return;
    const target = Math.max(0, Math.round(rect.top + window.scrollY - offset));
    try { window.scrollTo({ top: target, behavior: "smooth" }); }
    catch (err) { window.scrollTo(0, target); }
  }

  function showDetail(name) {
    const c = CHARACTERS.find((x) => x.name === name);
    const box = el("char-detail");
    if (!box) return;
    if (!c) { box.classList.add("hidden"); box.innerHTML = ""; currentName = ""; setSelectedCard(""); return; }
    currentName = c.name;
    box.innerHTML = '<button class="btn cd-close" type="button">关闭</button>' + buildBody(c);
    // 去掉 Builds 自带头部，避免与详情页 cd-head 重复
    box.querySelectorAll(".cd-build .build-head").forEach(function (n) { n.remove(); });
    box.classList.remove("hidden");
    box.querySelector(".cd-close").onclick = closeDetail;
    setSelectedCard(c.name);
    scrollDetailIntoView();
    if (history.replaceState) {
      try { history.replaceState(null, "", "#/chars?char=" + encodeURIComponent(c.name)); } catch (err) { /* 忽略 */ }
    }
  }

  function closeDetail() {
    const box = el("char-detail");
    if (box) { box.classList.add("hidden"); box.innerHTML = ""; }
    currentName = "";
    setSelectedCard("");
    if (history.replaceState) {
      try { history.replaceState(null, "", "#/chars"); } catch (err) { /* 忽略 */ }
    }
  }

  function openFromHash(params) {
    let char = params && params.char;
    if (char === undefined) {
      const m = /[?&]char=([^&]+)/.exec(location.hash || "");
      if (m) {
        try { char = decodeURIComponent(m[1].replace(/\+/g, " ")); } catch (err) { char = m[1]; }
      }
    }
    if (!char) return;
    char = String(char).trim();
    if (CHARACTERS.some((c) => c.name === char)) {
      if (char !== currentName || el("char-detail").classList.contains("hidden")) {
        // 深链时清掉筛选条件，保证详情卡片可见
        if (state.q || state.element || state.role) {
          state.q = ""; state.element = ""; state.role = "";
          const search = el("char-search");
          if (search) search.value = "";
          const roleSel = el("char-role-filter");
          if (roleSel) roleSel.value = "";
          renderChips();
          renderGrid();
        }
        showDetail(char);
      } else {
        // 初始加载时 page-chars 尚不可见，showDetail 里的滚动会跳过；路由激活后补滚一次
        scrollDetailIntoView();
      }
    }
  }

  function bind() {
    el("char-search").addEventListener("input", (e) => { state.q = e.target.value.trim(); renderGrid(); });
    el("char-role-filter").addEventListener("change", (e) => { state.role = e.target.value; renderGrid(); });
    // 路由变化（含 #/chars?char=钟离 深链）
    document.addEventListener("page:change", (e) => {
      if (e.detail && e.detail.page === "chars") openFromHash(e.detail.params);
    });
    renderChips();
    renderGrid();
    // 直接打开 #/chars?char=… 时，若 route 已先触发过，这里再兜一次
    if (/^#\/chars/.test(location.hash || "")) openFromHash(null);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();
})();
