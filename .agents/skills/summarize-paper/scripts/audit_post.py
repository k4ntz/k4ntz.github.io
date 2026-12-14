#!/usr/bin/env python3
"""Audit a built blog post in out/ for raw Markdown leaks, broken images, and capture Chrome screenshots.

Usage:
  python3 audit_post.py --slug reasoning-models-autonomous-driving --shots /path/to/scratch/shots
"""

import argparse
import base64
import glob
import html
import http.server
import json
import os
import re
import socket
import socketserver
import struct
import subprocess
import sys
import threading
import time
import urllib.request

DEFAULT_REPO = "/Users/kantoz/Documents/k4ntz.github.io"
CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


def audit_markdown_html(out_dir: str) -> int:
    total_hits = 0
    for p in sorted(glob.glob(f"{out_dir}/blogs/*/index.html")):
        s = open(p, encoding="utf-8").read()
        m = re.search(r"<article[^>]*>(.*?)</article>", s, re.S)
        if not m:
            continue
        body = re.sub(r"<(code|pre|script|style)[^>]*>.*?</\1>", "", m.group(1), flags=re.S)
        text = html.unescape(re.sub(r"<[^>]+>", "\n", body))
        hits = [
            l.strip()[:120]
            for l in text.splitlines()
            if l.strip()
            and ("**" in l or l.strip().startswith("*(") or l.strip().startswith("- ") or "### " in l)
        ]
        total_hits += len(hits)
        print(f"MD_AUDIT {p.split('/out/')[1]} HITS={len(hits)}")
        for h in hits:
            print(f"  > {h}")
    return total_hits


def capture_post(out_dir: str, slug: str, shots_dir: str):
    os.makedirs(shots_dir, exist_ok=True)

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw):
            super().__init__(*a, directory=out_dir, **kw)

        def log_message(self, format, *a):
            pass

    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

    s_sock = socket.socket()
    s_sock.bind(("127.0.0.1", 0))
    cdp_port = s_sock.getsockname()[1]
    s_sock.close()

    proc = subprocess.Popen(
        [
            CHROME_BIN,
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            f"--remote-debugging-port={cdp_port}",
            "--window-size=1280,980",
            "about:blank",
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    try:
        ws_url = None
        for _ in range(50):
            try:
                tabs = json.loads(urllib.request.urlopen(f"http://127.0.0.1:{cdp_port}/json").read().decode())
                for tab in tabs:
                    if tab.get("type") == "page" and tab.get("webSocketDebuggerUrl"):
                        ws_url = tab["webSocketDebuggerUrl"]
                        break
                if ws_url:
                    break
            except Exception:
                pass
            time.sleep(0.15)
        if not ws_url:
            raise RuntimeError("Chrome CDP failed to start")

        m = re.match(r"ws://([^:/]+):(\d+)(/.*)", ws_url)
        ws = socket.create_connection((m.group(1), int(m.group(2))), timeout=15)
        key = base64.b64encode(os.urandom(16)).decode()
        ws.sendall(
            (
                f"GET {m.group(3)} HTTP/1.1\r\n"
                f"Host: {m.group(1)}:{m.group(2)}\r\n"
                "Upgrade: websocket\r\n"
                "Connection: Upgrade\r\n"
                f"Sec-WebSocket-Key: {key}\r\n"
                "Sec-WebSocket-Version: 13\r\n\r\n"
            ).encode()
        )
        resp = b""
        while b"\r\n\r\n" not in resp:
            resp += ws.recv(4096)

        buf = bytearray()

        def ws_recv():
            while True:
                while len(buf) < 2:
                    buf.extend(ws.recv(65536))
                b1, b2 = buf[0], buf[1]
                length, idx = b2 & 0x7F, 2
                if length == 126:
                    while len(buf) < 4:
                        buf.extend(ws.recv(65536))
                    length, idx = struct.unpack("!H", buf[2:4])[0], 4
                elif length == 127:
                    while len(buf) < 10:
                        buf.extend(ws.recv(65536))
                    length, idx = struct.unpack("!Q", buf[2:10])[0], 10
                while len(buf) < idx + length:
                    buf.extend(ws.recv(65536))
                payload = bytes(buf[idx : idx + length])
                del buf[: idx + length]
                if (b1 & 0x0F) == 1:
                    return json.loads(payload.decode("utf-8"))

        cid = [0]

        def cdp(method, params=None):
            cid[0] += 1
            mid = cid[0]
            data = json.dumps({"id": mid, "method": method, "params": params or {}}).encode("utf-8")
            mask = os.urandom(4)
            header = bytearray([0x81])
            n = len(data)
            if n < 126:
                header.append(0x80 | n)
            elif n < 65536:
                header.append(0x80 | 126)
                header.extend(struct.pack("!H", n))
            else:
                header.append(0x80 | 127)
                header.extend(struct.pack("!Q", n))
            header.extend(mask)
            ws.sendall(bytes(header) + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))
            while True:
                msg = ws_recv()
                if msg.get("id") == mid:
                    return msg.get("result", {})

        def eval_js(expr):
            return cdp("Runtime.evaluate", {"expression": expr, "returnByValue": True}).get("result", {}).get("value")

        def snap(name):
            r = cdp("Page.captureScreenshot", {"format": "png"})
            out_path = os.path.join(shots_dir, name)
            with open(out_path, "wb") as f:
                f.write(base64.b64decode(r["data"]))
            print(f"SAVED {out_path}")

        cdp("Page.enable")
        cdp("Emulation.setDeviceMetricsOverride", {"width": 1280, "height": 980, "deviceScaleFactor": 2, "mobile": False})
        cdp("Page.navigate", {"url": f"http://127.0.0.1:{port}/blogs/{slug}/"})
        time.sleep(2.2)

        info = eval_js(
            """(() => {
              const imgs = [...document.querySelectorAll('article img')].map(i => ({
                src: i.getAttribute('src'),
                ok: i.complete && i.naturalWidth > 0,
                w: i.naturalWidth,
                h: i.naturalHeight
              }));
              const charts = [...document.querySelectorAll('.sci-chart-card')].map((c, idx) => ({
                idx,
                title: c.querySelector('.sci-chart-title')?.textContent || '',
                tabs: [...c.querySelectorAll('.sci-chart-tab')].map(t => t.textContent)
              }));
              return { imgs, chartCount: charts.length, charts };
            })()"""
        )
        print("DOM_INFO:", json.dumps(info, indent=2))

        broken = [im for im in info["imgs"] if not im["ok"]]
        if broken:
            raise RuntimeError(f"Broken images detected: {broken}")

        # Capture Motivation / first blog figure
        eval_js(
            """(() => {
              const fig = document.querySelector('figure.blog-figure') || document.querySelector('article h2');
              if (fig) window.scrollTo(0, fig.getBoundingClientRect().top + window.scrollY - 220);
            })()"""
        )
        time.sleep(0.35)
        snap("00_motivation.png")

        # Capture every interactive chart in Light mode
        for idx in range(info["chartCount"]):
            eval_js(
                f"""(() => {{
                  const c = document.querySelectorAll('.sci-chart-card')[{idx}];
                  if (c) window.scrollTo(0, c.getBoundingClientRect().top + window.scrollY - 140);
                }})()"""
            )
            time.sleep(0.35)
            snap(f"chart_{idx:02d}_light.png")

        # Toggle Dark mode and capture the last chart for contrast check
        if info["chartCount"] > 0:
            eval_js(
                """(() => {
                  const btn = document.querySelector('button[aria-label*="theme" i], button[aria-label*="mode" i], .theme-toggle-btn');
                  if (btn) btn.click();
                  else document.documentElement.classList.add('dark');
                })()"""
            )
            time.sleep(0.4)
            snap(f"chart_{info['chartCount'] - 1:02d}_dark.png")
    finally:
        proc.terminate()
        httpd.shutdown()


def main():
    parser = argparse.ArgumentParser(description="Audit built blog post HTML and capture Chrome screenshots.")
    parser.add_argument("--slug", required=True, help="Blog post slug under /blogs/<slug>/")
    parser.add_argument("--shots", required=True, help="Directory to write PNG screenshots")
    parser.add_argument("--repo", default=DEFAULT_REPO, help="Path to k4ntz.github.io repo root")
    args = parser.parse_args()

    out_dir = os.path.join(args.repo, "out")
    hits = audit_markdown_html(out_dir)
    if hits > 0:
        sys.exit(f"FAIL: Found {hits} raw Markdown artifacts in built blog HTML.")
    capture_post(out_dir, args.slug, args.shots)
    print("AUDIT_PASSED")


if __name__ == "__main__":
    main()
