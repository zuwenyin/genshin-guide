// 首页：角色头像列表（元素筛选 + 名称搜索）与圣遗物装备配置面板
(function () {
  "use strict";

  // 元素 chips 的展示顺序（只显示数据中实际存在的元素）
  var ELEMENT_ORDER = ["火", "水", "风", "雷", "草", "冰", "岩"];
  var DEFAULT_BUILD_CHAR = "胡桃";

  var state = { element: "", q: "" };

  function byId(id) {
    return document.getElementById(id);
  }

  // HTML 转义：所有拼接进 innerHTML 的数据都经过这里
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function getChars() {
    if (typeof CHARACTERS === "undefined" || !Array.isArray(CHARACTERS)) return [];
    return CHARACTERS.filter(function (c) {
      return c && c.name;
    });
  }

  function elementClass(element) {
    if (window.Guide && typeof window.Guide.elementClass === "function") {
      try {
        return window.Guide.elementClass(element);
      } catch (err) {
        /* 回退到本地拼接 */
      }
    }
    return "element-" + (element || "");
  }

  /* ---------------- 角色头像列表 ---------------- */

  function elementList(chars) {
    var present = [];
    chars.forEach(function (c) {
      if (c.element && present.indexOf(c.element) === -1) present.push(c.element);
    });
    var ordered = ELEMENT_ORDER.filter(function (e) {
      return present.indexOf(e) !== -1;
    });
    present.forEach(function (e) {
      if (ordered.indexOf(e) === -1) ordered.push(e);
    });
    return ordered;
  }

  function rosterItemHtml(c) {
    var name = String(c.name || "");
    var element = String(c.element || "");
    var role = String(c.role || "");
    var avatar = String(c.avatar || "");
    var href = "#/chars?char=" + encodeURIComponent(name);
    var fallback = esc(name.charAt(0) || "?");
    var title = name + (element ? " · " + element : "") + (role ? " · " + role : "");
    var imgHtml = avatar
      ? '<img src="' + esc(avatar) + '" alt="' + esc(name) + '" loading="lazy" decoding="async" ' +
        'onerror="this.style.display=\'none\';var f=this.nextElementSibling;if(f){f.style.display=\'flex\';}">'
      : "";
    return (
      '<a class="roster-item ' + esc(elementClass(element)) + '" href="' + esc(href) + '"' +
        ' data-name="' + esc(name) + '" data-element="' + esc(element) + '"' +
        ' title="' + esc(title) + '" aria-label="' + esc(title) + '">' +
        '<span class="roster-avatar">' +
          imgHtml +
          '<span class="roster-avatar-fallback" aria-hidden="true">' + fallback + "</span>" +
        "</span>" +
        '<span class="roster-name">' + esc(name) + "</span>" +
        '<span class="roster-tags">' +
          (element ? '<span class="roster-tag roster-tag-el">' + esc(element) + "</span>" : "") +
          (role ? '<span class="roster-tag roster-tag-role">' + esc(role) + "</span>" : "") +
        "</span>" +
      "</a>"
    );
  }

  function renderFilters(chars) {
    var box = byId("home-char-filters");
    if (!box) return;
    var elements = elementList(chars);
    var allActive = state.element === "";
    var html =
      '<button type="button" class="chip home-chip' + (allActive ? " active" : "") + '"' +
        ' data-element="" aria-pressed="' + (allActive ? "true" : "false") + '">全部</button>';
    elements.forEach(function (e) {
      var active = state.element === e;
      html +=
        '<button type="button" class="chip home-chip ' + esc(elementClass(e)) + (active ? " active" : "") + '"' +
          ' data-element="' + esc(e) + '" aria-pressed="' + (active ? "true" : "false") + '">' + esc(e) + "</button>";
    });
    box.innerHTML = html;
  }

  function applyFilter() {
    var chars = getChars();
    var grid = byId("home-char-grid");
    var empty = byId("home-roster-empty");
    var desc = byId("home-roster-desc");
    var q = state.q.toLowerCase();
    var shown = 0;

    if (grid) {
      var items = grid.querySelectorAll(".roster-item");
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var name = (item.getAttribute("data-name") || "").toLowerCase();
        var element = item.getAttribute("data-element") || "";
        var ok = (!state.element || element === state.element) && (!q || name.indexOf(q) !== -1);
        item.hidden = !ok;
        if (ok) shown++;
      }
    }

    if (empty) {
      if (!chars.length) {
        empty.textContent = "角色数据尚未加载，暂时无法显示角色列表，请刷新页面重试。";
        empty.classList.remove("hidden");
      } else {
        empty.textContent = "没有匹配的角色，换个筛选条件试试。";
        empty.classList.toggle("hidden", shown > 0);
      }
    }

    if (desc) {
      desc.textContent = "共 " + chars.length + " 名角色 · 当前显示 " + shown + " 名 · 点击头像查看培养建议";
    }
  }

  function initRoster(chars) {
    var grid = byId("home-char-grid");
    var search = byId("home-char-search");
    var filters = byId("home-char-filters");
    if (!grid) return;

    if (!chars.length) {
      grid.innerHTML = '<p class="msg msg-info home-empty">角色数据尚未加载，暂时无法显示角色列表，请刷新页面重试。</p>';
      applyFilter();
      return;
    }

    grid.innerHTML = chars.map(rosterItemHtml).join("");
    renderFilters(chars);

    if (search) {
      state.q = (search.value || "").trim();
      var onSearch = function () {
        state.q = (search.value || "").trim();
        applyFilter();
      };
      search.addEventListener("input", onSearch);
      search.addEventListener("search", onSearch);
    }

    if (filters) {
      filters.addEventListener("click", function (ev) {
        var target = ev.target;
        var btn = target && typeof target.closest === "function" ? target.closest(".chip") : null;
        if (!btn || !filters.contains(btn)) return;
        var value = btn.getAttribute("data-element") || "";
        if (value === state.element) return;
        state.element = value;
        var chips = filters.querySelectorAll(".chip");
        for (var i = 0; i < chips.length; i++) {
          var on = (chips[i].getAttribute("data-element") || "") === value;
          chips[i].classList.toggle("active", on);
          chips[i].setAttribute("aria-pressed", on ? "true" : "false");
        }
        applyFilter();
      });
    }

    applyFilter();
  }

  /* ---------------- 圣遗物装备配置面板 ---------------- */

  function parseHashChar(chars) {
    var hash = String(location.hash || "").replace(/^#/, "");
    var qi = hash.indexOf("?");
    if (qi === -1) return null;
    var query = hash.slice(qi + 1);
    var m = /(?:^|&)char=([^&]*)/.exec(query);
    if (!m || !m[1]) return null;
    var name = m[1];
    try {
      name = decodeURIComponent(name);
    } catch (err) {
      /* 保留原始值继续匹配 */
    }
    name = name.replace(/\+/g, " ");
    return chars.find(function (c) {
      return c.name === name;
    }) || null;
  }

  function renderBuild(c, body) {
    var name = esc(c.name);
    var builds = window.Builds;
    if (!builds || typeof builds.renderHtml !== "function") {
      body.innerHTML =
        '<p class="msg msg-info home-build-missing">配装面板模块尚未加载（js/builds.js 未就绪），暂时无法展示「' +
        name + '」的圣遗物装备配置。请稍后刷新页面重试，或前往「角色培养」页查看。</p>';
      return;
    }
    try {
      var html = builds.renderHtml(c);
      if (typeof html !== "string" || !html.replace(/\s+/g, "")) {
        throw new Error("Builds.renderHtml 返回为空");
      }
      body.innerHTML = html;
    } catch (err) {
      var message = err && err.message ? err.message : String(err);
      body.innerHTML =
        '<p class="msg msg-warn home-build-error">「' + name + '」的配装面板渲染失败：' + esc(message) +
        "。可稍后重试，或前往「角色培养」页查看。</p>";
      if (window.console && typeof window.console.warn === "function") {
        window.console.warn("[home] 配装面板渲染失败：", err);
      }
    }
  }

  function initBuild(chars) {
    var select = byId("home-build-char");
    var body = byId("home-build-body");
    if (!select || !body) return;

    if (!chars.length) {
      select.innerHTML = '<option value="">暂无角色数据</option>';
      select.disabled = true;
      body.innerHTML = '<p class="msg msg-warn home-build-error">角色数据尚未加载，配装面板暂不可用，请刷新页面重试。</p>';
      return;
    }

    var sorted = chars.slice().sort(function (a, b) {
      return String(a.name).localeCompare(String(b.name), "zh-Hans-CN");
    });
    select.innerHTML = sorted.map(function (c) {
      var label = c.name + " · " + (c.element || "?") + " · " + (c.role || "?");
      return '<option value="' + esc(c.name) + '">' + esc(label) + "</option>";
    }).join("");
    select.disabled = false;

    var current = "";

    function setChar(name) {
      var c = chars.find(function (x) {
        return x.name === name;
      });
      if (!c) return false;
      current = c.name;
      if (select.value !== c.name) select.value = c.name;
      renderBuild(c, body);
      return true;
    }

    // 默认选中代表性角色（胡桃），否则按排序后的第一位
    var initial = chars.find(function (c) {
      return c.name === DEFAULT_BUILD_CHAR;
    }) || sorted[0];
    // 若 URL hash 带 ?char=（从角色详情返回 / 深链），同步选中该角色
    var fromHash = parseHashChar(chars);
    if (fromHash) initial = fromHash;
    setChar(initial.name);

    select.addEventListener("change", function () {
      setChar(select.value);
    });

    window.addEventListener("hashchange", function () {
      var c = parseHashChar(chars);
      if (c && c.name !== current) setChar(c.name);
    });
  }

  /* ---------------- 入口 ---------------- */

  function init() {
    var chars = getChars();
    initRoster(chars);
    initBuild(chars);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
