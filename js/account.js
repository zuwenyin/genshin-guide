// 账号信息页：米游社 UID 查询
(function () {
  "use strict";

  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  function msg(className, html) {
    return '<div class="msg ' + className + '">' + html + "</div>";
  }

  function renderProfile(data) {
    const u = (data && data.data && data.data.user_info) || {};
    const levelExp = (u.level_exps || []).find((x) => x.game_id === 2);
    const certs = (u.certifications || []).map((c) => esc(c.label)).join("、");
    return '<div class="acct-card">' +
      '<h3>账号资料</h3>' +
      '<div class="acct-profile">' +
        (u.avatar_url ? '<img src="' + esc(u.avatar_url) + '" alt="头像">' : "") +
        "<div>" +
          '<div class="ap-main">' + esc(u.nickname || "（未获取到昵称）") + "</div>" +
          '<div class="ap-sub">UID：' + esc(u.uid || "—") + "</div>" +
          (levelExp ? '<div class="ap-sub">米游社原神分区等级：' + esc(levelExp.level) + "</div>" : "") +
          (u.introduce ? '<div class="ap-sub">简介：' + esc(u.introduce) + "</div>" : "") +
          (certs ? '<div class="ap-sub">认证：' + certs + "</div>" : "") +
          (u.ip_region ? '<div class="ap-sub">IP 属地：' + esc(u.ip_region) + "</div>" : "") +
        "</div>" +
      "</div>" +
    "</div>";
  }

  // 角色列表接口返回结构不固定，尽量宽松解析
  function extractList(payload) {
    if (!payload) return null;
    if (Array.isArray(payload)) return payload;
    const d = payload.data;
    if (Array.isArray(d)) return d;
    if (d && Array.isArray(d.avatarList)) return d.avatarList;
    if (d && Array.isArray(d.avatar_list)) return d.avatar_list;
    if (d && Array.isArray(d.character_list)) return d.character_list;
    if (d && Array.isArray(d.list)) return d.list;
    return null;
  }

  // 角色头像：优先用本地角色库头像，接口带的头像 URL 兜底；失败退回文字首字
  function charAvatarHtml(name, known, c) {
    const initial = esc((name || "?").charAt(0));
    const src = (known && known.avatar) || (c && (c.avatar_url || c.avatar)) || "";
    const img = src
      ? '<img src="' + esc(src) + '" alt="' + esc(name) + '" loading="lazy" ' +
        'onerror="this.style.display=\'none\';var f=this.nextElementSibling;if(f){f.style.display=\'flex\';}">'
      : "";
    const elCls = known && window.Guide && typeof Guide.elementClass === "function" ? " " + esc(Guide.elementClass(known.element)) : "";
    return '<span class="acct-avatar-wrap' + elCls + '">' + img +
      '<span class="acct-avatar-fallback" aria-hidden="true"' + (img ? "" : ' style="display:flex"') + ">" + initial + "</span></span>";
  }

  function renderCharList(list) {
    if (!list || !list.length) return "";
    const rows = list.map((c) => {
      const name = c.name || c.avatar_name || c.character_name || c.nickname || "未知角色";
      const level = c.level || (c.avatar_level != null ? c.avatar_level : "—");
      const cons = c.constellation_level != null ? "C" + c.constellation_level : "—";
      const weapon = c.weapon || (c.weapon_name || "—");
      const known = Guide.findChar(name);
      const link = known
        ? '<a href="#/chars?char=' + encodeURIComponent(known.name) + '">查看培养建议</a>'
        : '<span style="color:var(--text-dim)">暂无培养建议</span>';
      return "<tr><td>" + charAvatarHtml(name, known, c) + "</td><td>" + esc(name) + "</td><td>" + esc(level) + "</td><td>" + esc(cons) +
        "</td><td>" + esc(weapon) + "</td><td>" + link + "</td></tr>";
    }).join("");
    return '<div class="acct-card">' +
      '<h3>角色列表（' + list.length + "）</h3>" +
      '<div class="char-table-wrap">' +
      '<table class="char-table">' +
        "<thead><tr><th>头像</th><th>角色</th><th>等级</th><th>命座</th><th>武器</th><th>培养建议</th></tr></thead>" +
        "<tbody>" + rows + "</tbody>" +
      "</table>" +
      "</div>" +
    "</div>";
  }

  async function submit() {
    const uid = el("acct-uid").value.trim();
    const result = el("account-result");
    result.innerHTML = "";
    if (!/^\d{6,12}$/.test(uid)) {
      result.innerHTML = msg("msg-warn", "请输入 6-12 位数字米游社 UID。");
      return;
    }
    const cookie = el("acct-cookie").value.trim();
    const btn = el("acct-submit");
    btn.disabled = true;
    try {
      if (cookie) {
        await fetch("/api/cookie", { method: "POST", body: cookie });
      }
      result.innerHTML = msg("msg-info", "正在查询米游社…");
      // 1) 个人资料
      let profileHtml = "";
      try {
        const r1 = await fetch("/api/profile?uid=" + encodeURIComponent(uid));
        const p1 = await r1.json();
        if (p1 && p1.data && p1.data.user_info) {
          profileHtml = renderProfile(p1);
        } else {
          profileHtml = msg("msg-warn", "个人资料获取失败：" + esc((p1 && p1.message) || "未知错误") +
            "。可能需要有效的米游社登录 Cookie（接口返回 retcode=" + esc(p1 && p1.retcode) + "）。");
        }
      } catch (err) {
        profileHtml = msg("msg-warn", "个人资料请求异常：" + esc(err.message) + "。请确认 server.py 正在运行。");
      }
      result.innerHTML = profileHtml;

      // 2) 角色列表（需登录态，尽力而为）
      try {
        const r2 = await fetch("/api/characters?uid=" + encodeURIComponent(uid));
        const p2 = await r2.json();
        const list = extractList(p2);
        if (list && list.length) {
          result.innerHTML += renderCharList(list);
        } else {
          result.innerHTML += msg("msg-info",
            "角色列表未获取到：" + esc((p2 && p2.message) || "接口无数据") +
            "（retcode=" + esc(p2 && p2.retcode) + "）。角色列表需要有效的米游社登录 Cookie，且可能触发安全验证；" +
            "个人资料部分不受影响。");
        }
      } catch (err) {
        result.innerHTML += msg("msg-info", "角色列表请求异常：" + esc(err.message));
      }
    } finally {
      btn.disabled = false;
    }
  }

  function bind() {
    el("acct-submit").addEventListener("click", submit);
    el("acct-clear").addEventListener("click", () => {
      el("acct-uid").value = "";
      el("acct-cookie").value = "";
      el("account-result").innerHTML = "";
    });
    el("acct-uid").addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
  }

  document.addEventListener("DOMContentLoaded", bind);
})();
