// 路由 + 全局工具
(function () {
  "use strict";

  const pages = ["home", "map", "chars", "account"];

  // 解析 hash：支持 #/page?char=名字&k=v
  function parseHash() {
    const raw = (location.hash || "#/").replace(/^#\/?/, "");
    const qi = raw.indexOf("?");
    const pagePart = qi === -1 ? raw : raw.slice(0, qi);
    const query = qi === -1 ? "" : raw.slice(qi + 1);
    const params = {};
    query.split("&").forEach(function (pair) {
      if (!pair) return;
      const i = pair.indexOf("=");
      const k = i === -1 ? pair : pair.slice(0, i);
      const v = i === -1 ? "" : pair.slice(i + 1);
      try {
        params[decodeURIComponent(k.replace(/\+/g, " "))] = decodeURIComponent(v.replace(/\+/g, " "));
      } catch (err) {
        params[k] = v;
      }
    });
    const page = pages.includes(pagePart) ? pagePart : "home";
    return { page: page, params: params, anchor: pagePart };
  }

  function route() {
    const raw = location.hash || "";
    const isAnchor = raw !== "" && !raw.startsWith("#/");
    const info = parseHash();
    const page = isAnchor ? "home" : info.page;
    document.querySelectorAll(".page").forEach(function (el) { el.classList.remove("active"); });
    const target = document.getElementById("page-" + page);
    if (target) target.classList.add("active");
    document.querySelectorAll(".nav-link").forEach(function (a) {
      a.classList.toggle("active", a.dataset.page === page);
    });
    // 页内锚点（如 #home-map-section）交给浏览器滚动，不要拉回顶部
    if (!isAnchor) window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent("page:change", {
      detail: { page: page, params: info.params }
    }));
  }

  window.addEventListener("hashchange", route);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", route);
  else route();
  window.Guide = {
    route: route,
    parseHash: parseHash,
    // 按名字查角色数据（账号页关联培养建议用）；先精确匹配再模糊
    findChar: function (name) {
      if (typeof CHARACTERS === "undefined") return null;
      const n = (name || "").trim();
      if (!n) return null;
      return CHARACTERS.find(function (c) { return c.name === n; }) ||
        CHARACTERS.find(function (c) { return c.name.includes(n) || n.includes(c.name); }) || null;
    },
    // 角色名 → 元素色 class
    elementClass: function (el) {
      return "element-" + (el || "");
    }
  };
})();
