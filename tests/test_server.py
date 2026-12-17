import http.client
import os
import socket
import subprocess
import sys
import time
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class ServerStaticAccessTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            cls.port = sock.getsockname()[1]
        cls.proc = subprocess.Popen(
            [sys.executable, "server.py", str(cls.port)],
            cwd=ROOT,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        for _ in range(80):
            try:
                status, _ = cls._get("/")
                if status == 200:
                    return
            except OSError:
                time.sleep(0.1)
        cls.proc.terminate()
        raise RuntimeError("server.py did not start")

    @classmethod
    def tearDownClass(cls):
        cls.proc.terminate()
        try:
            cls.proc.wait(timeout=5)
        except subprocess.TimeoutExpired:
            cls.proc.kill()
            cls.proc.wait(timeout=5)

    @classmethod
    def _get(cls, path):
        conn = http.client.HTTPConnection("127.0.0.1", cls.port, timeout=2)
        try:
            conn.request("GET", path)
            response = conn.getresponse()
            return response.status, response.read()
        finally:
            conn.close()

    def test_config_directory_is_not_served(self):
        name = f"test-probe-{os.getpid()}.txt"
        probe = ROOT / "config" / name
        marker = b"local-cookie-probe"
        probe.parent.mkdir(exist_ok=True)
        probe.write_bytes(marker)
        try:
            for path in (
                f"/config/{name}",
                f"/%63onfig/{name}",
                f"/config%2f{name}",
                f"/config%5c{name}",
                "/.git/config",
            ):
                status, body = self._get(path)
                self.assertEqual(status, 404, path)
                self.assertNotIn(marker, body, path)
        finally:
            probe.unlink(missing_ok=True)

    def test_homepage_still_served(self):
        status, body = self._get("/")
        self.assertEqual(status, 200)
        self.assertIn("提瓦特攻略".encode("utf-8"), body)


if __name__ == "__main__":
    unittest.main()
