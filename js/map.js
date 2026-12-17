// 地图页 + 首页大地图初始化（核心逻辑在 js/map-core.js 的 window.GameMap）
(function () {
  "use strict";

  if (!window.GameMap || typeof window.GameMap.create !== "function") return;

  // 地图页
  window.teyvatMap = window.GameMap.create({
    containerId: "teyvat-map",
    panelId: "region-panel",
    page: "map"
  });
  // 首页大地图
  window.homeMap = window.GameMap.create({
    containerId: "home-map",
    panelId: "home-region-panel",
    page: "home"
  });
})();
