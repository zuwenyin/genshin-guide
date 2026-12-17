# 提瓦特攻略 · 原神地图与角色培养指南

一个本地运行的原神非官方攻略单页网站：交互式提瓦特地图、角色培养速查，以及米游社账号资料查询。

![首页预览](docs/preview.png)

## 功能

- **交互式地图**：查看蒙德、璃月、稻妻、须弥、枫丹、纳塔、至冬、雪山、沉玉谷、挪德卡莱等地区，点击地区查看特产、区域 BOSS、秘境与探索要点；支持缩放与区域跳转。
- **角色培养建议**：133 名角色的头像、武器、圣遗物、天赋升级优先级、主词条、配队与培养提示；支持搜索、元素与定位筛选。
- **米游社账号信息**：按 UID 查询公开资料；配置米游社 Cookie 后尝试获取角色列表，并关联到本站的培养建议（角色列表接口可能需要通过安全验证）。

## 快速开始

需要 Python 3（只使用标准库，无需安装依赖）。

```bash
git clone https://github.com/zuwenyin/genshin-guide.git
cd genshin-guide
python server.py
```

浏览器打开 <http://127.0.0.1:8765>。默认只监听本机回环地址，可通过参数指定端口：

```bash
python server.py 9000
```

前端为纯静态资源，也可以部署到任意静态托管服务；但「账号信息」页的 `/api/*` 接口依赖本地 `server.py`，纯静态托管时不可用。`server.py` 仅供本机使用，请勿暴露到公网。

## 米游社账号查询说明

- 个人资料使用米游社公开接口 `bbs-api.miyoushe.com/user/wapi/getUserFullInfo`，通常无需登录。
- 角色列表使用 `api-takumi-record.mihoyo.com/game_record/app/genshin/api/character/list`，需要登录态且可能触发安全验证：
  1. 在浏览器登录 <https://bbs.miyoushe.com/ys/>，在控制台执行 `document.cookie` 复制整串；
  2. 打开本站「账号信息」页，填入 UID 和 Cookie 后点击「查询」；
  3. Cookie 通过 `POST /api/cookie` 保存到本机的 `config/cookie.txt`（已被 `.gitignore` 忽略），仅由本机 `server.py` 转发给米游社接口，不会回传给页面或上传到本项目的其他服务器。
- 请仅查询你有权访问的账号，并遵守米游社的使用条款。接口可能随官方调整而变化。

## 目录结构

```text
genshin-guide/
├── index.html          # 单页入口
├── css/                # 页面样式
├── js/                 # 路由、地图、角色、账号交互与生成后的角色数据
├── data/               # 地图区域多边形、地区资料与原始数据
├── assets/
│   ├── img/avatars/    # 角色头像
│   ├── map-tiles/      # 离线地图瓦片
│   └── vendor/         # Leaflet、proj4js、Proj4Leaflet
├── tools/              # 数据抓取、生成与端到端验证脚本
├── tests/              # Python 单元测试
├── server.py           # 本地静态服务器 + 米游社 API 代理
├── LICENSE
└── THIRD_PARTY_NOTICES.md
```

## 开发与验证

- 角色数据：`js/characters.js` 由 `node tools/build-site.js` 从 `tools/zh-*.js` 生成。
- 单元测试（需要 Python 3）：

  ```bash
  python -m unittest discover -s tests
  ```

- 端到端验证（可选，需要 Node.js、Chrome 和 Python；可通过 `CHROME_PATH`、`PYTHON_PATH` 指定路径）：

  ```bash
  node tools/verify-site.js
  ```

  截图与报告会写入 `tools/_shots/`（已被 `.gitignore` 忽略）。

## 许可证与声明

- 本项目的原创源代码和项目文档采用 [MIT License](LICENSE)。
- 游戏素材、公开攻略数据以及 Leaflet、proj4js、Proj4Leaflet 等第三方内容不适用 MIT，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
- 本项目是非官方粉丝作品，与米哈游无关。攻略数据仅供参考，请以游戏内实际为准。
