// 提瓦特地图核心：首页大地图与地图页共用（Leaflet + BWIKI 默认 G 图层全彩瓦片 + 区域多边形 + 地区面板）
(function () {
  "use strict";

  if (typeof L === "undefined" || typeof MAP_REGIONS === "undefined") return;

  // 与 BWIKI 地图部件一致的坐标系：游戏坐标 × 1/128 = zoom0 像素
  const TILE_SCALE = 1 / 128;
  const crs = L.Util.extend({}, L.CRS.Simple, {
    transformation: new L.Transformation(TILE_SCALE, 0, TILE_SCALE, 0)
  });

  // BWIKI 的 OSS 瓦片文件名 y 已翻转（y = -leafletY - 1）
  // ?v=4：底图换成 BWIKI 默认 G 图层（全彩地表图），并补全至冬区域；用版本号绕开浏览器旧缓存
  const GameTiles = L.TileLayer.extend({
    getTileUrl: function (coords) {
      return "assets/map-tiles/" + coords.z + "/tile-" + coords.x + "_" + (-coords.y - 1) + ".png?v=4";
    }
  });

  // WGS84 十进制度 → 游戏坐标（照抄 BWIKI widget 的 Web Mercator 转换）
  const MERC =
    "+proj=merc +a=6378206 +b=6356584.314245179 +lat_ts=0.0 +lon_0=0.0 +x_0=0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +wktext +no_defs";
  const SCALE = 0.0004883406312203475;

  function toLatLngs(region) {
    // polygon: [[x, y], ...] 游戏坐标 → Leaflet latlng [y, x]
    return region.version === 4
      ? region.polygon.map(function (p) { return [p[1], p[0]]; })
      : region.polygon.map(function (p) {
          const m = proj4("WGS84", MERC, [p[0], p[1]]);
          return [-Math.round(m[1] * SCALE), Math.round(m[0] * SCALE)];
        });
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  const maps = [];

  function createMap(opts) {
    opts = opts || {};
    const container = document.getElementById(opts.containerId || "");
    if (!container) return null;
    const panel = document.getElementById(opts.panelId || "");
    const page = opts.page || "home";

    const map = L.map(container, {
      crs: crs,
      center: [0, 0],
      zoom: 4,
      minZoom: 4,
      maxZoom: 8,
      noWrap: true,
      // 游戏坐标：覆盖全部地区（含至冬/挪德卡莱），并留出视口边距
      maxBounds: [[-9000, -14400], [6200, 4800]],
      attributionControl: false
    });
    new GameTiles({ tileSize: 256 }).addTo(map);

    const layers = {};
    let selectedId = null;

    // 快捷跳转条：放在 .map-wrap 之前（作为 .map-layout 的直接子元素，跨整行）
    const jump = document.createElement("div");
    jump.className = "region-jump";
    jump.dataset.map = opts.containerId || "";
    const wrap = container.closest ? container.closest(".map-wrap") : null;
    if (wrap && wrap.parentElement) wrap.parentElement.insertBefore(jump, wrap);
    else container.parentElement.insertBefore(jump, container.parentElement.firstChild);

    MAP_REGIONS.forEach(function (r) {
      const layer = L.polygon(toLatLngs(r), {
        color: r.color,
        weight: 2,
        opacity: 0.9,
        fillColor: r.color,
        fillOpacity: 0.16,
        className: "region-poly"
      }).addTo(map);
      layer.bindTooltip(r.name, { sticky: true, className: "region-tip", direction: "top" });
      layer.on("click", function () { selectRegion(r.id); });
      layers[r.id] = layer;

      const b = document.createElement("button");
      b.type = "button";
      b.textContent = r.name;
      b.dataset.region = r.id;
      b.addEventListener("click", function () { selectRegion(r.id); });
      jump.appendChild(b);
    });

    function renderPanel(r) {
      if (!panel) return;
      const guide = (typeof REGIONS !== "undefined")
        ? REGIONS.find(function (g) { return g.id === r.id; })
        : null;
      let html =
        '<h3><span class="region-tag" style="background:' + esc(r.color) + '"></span>' + esc(r.name) + "</h3>" +
        (guide ? '<p class="rp-desc">' + esc(guide.desc) + "</p>" : "");
      if (guide) {
        html +=
          '<div class="rp-item"><b>地区特产</b><span>' + esc(guide.specialty) + "</span></div>" +
          '<div class="rp-item"><b>区域 BOSS</b><span>' + esc(guide.boss) + "</span></div>" +
          '<div class="rp-item"><b>主要秘境</b><span>' + esc(guide.domain) + "</span></div>" +
          "<ul>" + guide.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
      } else {
        html += '<p class="rp-desc">探索要点：传送锚点优先解锁；特产与神瞳按多边形范围分片收集。</p>';
      }
      html += '<div class="panel-note">坐标来源：BWIKI Data:Map（与游戏内地图一致）· 底图：游戏瓦片</div>';
      panel.innerHTML = html;
    }

    function selectRegion(id) {
      if (!layers[id]) return;
      selectedId = id;
      Object.keys(layers).forEach(function (k) {
        layers[k].setStyle({ fillOpacity: k === id ? 0.4 : 0.16 });
        if (k === id) layers[k].bringToFront();
      });
      jump.querySelectorAll("button").forEach(function (b) {
        b.classList.toggle("active", b.dataset.region === id);
      });
      const r = MAP_REGIONS.find(function (x) { return x.id === id; });
      if (r) renderPanel(r);
      map.fitBounds(layers[id].getBounds(), { padding: [30, 30] });
    }

    document.addEventListener("page:change", function (e) {
      if (e.detail && e.detail.page === page) {
        setTimeout(function () { map.invalidateSize(); }, 60);
      }
    });

    const handle = {
      map: map,
      layers: layers,
      jump: jump,
      selectRegion: selectRegion,
      getSelected: function () { return selectedId; },
      invalidate: function () { map.invalidateSize(); }
    };
    maps.push(handle);
    return handle;
  }

  window.GameMap = { create: createMap, maps: maps };
})();
