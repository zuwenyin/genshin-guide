#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""提瓦特攻略 · 本地服务器：静态文件 + 米游社 API 代理（仅本机使用）。

用法：python server.py [端口，默认 8765]
然后浏览器打开 http://127.0.0.1:8765

说明：
- 米游社接口不允许浏览器跨域调用，因此由本机代理转发。
- Cookie 通过页面 POST /api/cookie 保存到 config/cookie.txt，仅存本机，不回传给页面。
"""
import json
import os
import re
import sys
import urllib.parse
import urllib.request

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
CONFIG_DIR = os.path.join(ROOT, "config")
COOKIE_FILE = os.path.join(CONFIG_DIR, "cookie.txt")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0 Safari/537.36")

PROFILE_URL = "https://bbs-api.miyoushe.com/user/wapi/getUserFullInfo"
CHARACTERS_URL = "https://api-takumi-record.mihoyo.com/game_record/app/genshin/api/character/list?game_hkr=1&game_biz=cn_gf01"


def load_cookie():
    try:
        with open(COOKIE_FILE, "r", encoding="utf-8") as f:
            return f.read().strip()
    except OSError:
        return ""


def save_cookie(raw):
    cookie = raw.strip()[:4096]
    os.makedirs(CONFIG_DIR, exist_ok=True)
    with open(COOKIE_FILE, "w", encoding="utf-8") as f:
        f.write(cookie)
    return bool(cookie)


def fetch_json(url, cookie="", referer=None):
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept": "application/json",
        "Origin": "https://www.miyoushe.com",
        "Referer": referer or "https://www.miyoushe.com/ys/accountCenter/postList?id=",
        "Host": urllib.parse.urlsplit(url).netloc,
    })
    if cookie:
        req.add_header("Cookie", cookie)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        # 本地站点：静态资源每次都向服务器确认，改完 JS/CSS/瓦片后浏览器不会继续用旧缓存
        if not self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, fmt, *args):  # 精简日志
        sys.stderr.write("[genshin-guide] %s\n" % (fmt % args))

    def _send_json(self, obj, status=200):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _is_private_path(self):
        # 静态文件服务不得暴露 Cookie 配置或仓库内部目录
        raw_path = urllib.parse.urlsplit(self.path).path
        parts = urllib.parse.unquote(raw_path).replace("\\", "/").split("/")
        return any(p.lower() in ("config", ".git") or p.startswith(".") for p in parts if p)

    def send_head(self):
        if self._is_private_path():
            self.send_error(404, "File not found")
            return None
        return super().send_head()

    def do_POST(self):
        if self.path == "/api/cookie":
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length).decode("utf-8", "replace") if length else ""
            ok = save_cookie(raw)
            self._send_json({"ok": ok, "hasCookie": ok})
        else:
            self._send_json({"error": "not found"}, 404)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/profile":
            uid = urllib.parse.parse_qs(parsed.query).get("uid", [""])[0]
            if not re.fullmatch(r"\d{6,12}", uid or ""):
                self._send_json({"retcode": -400, "message": "bad uid"})
                return
            try:
                data = fetch_json(
                    PROFILE_URL + "?uid=" + uid + "&gids=2",
                    load_cookie(),
                    referer="https://www.miyoushe.com/ys/accountCenter/postList?id=" + uid,
                )
                self._send_json(data if isinstance(data, dict) else {"message": "bad payload"})
            except Exception as e:  # noqa: BLE001
                self._send_json({"retcode": -500, "message": "请求失败: %s" % e})
            return
        if parsed.path == "/api/characters":
            uid = urllib.parse.parse_qs(parsed.query).get("uid", [""])[0]
            cookie = load_cookie()
            if not cookie:
                self._send_json({"retcode": -401, "message": "未配置米游社 Cookie，角色列表需要登录态"})
                return
            try:
                body = json.dumps({"role_id": uid, "server": "cn_gf01"}).encode("utf-8")
                req = urllib.request.Request(
                    CHARACTERS_URL,
                    data=body,
                    headers={
                        "User-Agent": UA,
                        "Accept": "application/json",
                        "Content-Type": "application/json",
                        "Cookie": cookie,
                        "Origin": "https://api-takumi-record.mihoyo.com",
                        "Referer": "https://api-takumi-record.mihoyo.com/",
                    },
                )
                with urllib.request.urlopen(req, timeout=15) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                self._send_json(data if isinstance(data, dict) else {"message": "bad payload"})
            except Exception as e:  # noqa: BLE001
                self._send_json({"retcode": -500, "message": "请求失败: %s" % e})
            return
        if parsed.path == "/api/cookie-status":
            self._send_json({"hasCookie": bool(load_cookie())})
            return
        super().do_GET()


def main():
    os.makedirs(CONFIG_DIR, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print("提瓦特攻略已启动: http://127.0.0.1:%d  (Ctrl+C 退出)" % PORT)
    server.serve_forever()


if __name__ == "__main__":
    main()
