#!/usr/bin/env bash
set -euo pipefail

PORT="8765"

usage() {
  cat <<'EOF'
Usage: images-portal.sh [-p PORT] [-h]

Serves docs/ on http://127.0.0.1:PORT/ with a strictly allowlisted /api/proxy
endpoint for URLs declared in docs/catalog.json so Chrome/Edge Folder Picker
downloads can stream official ISOs directly into your chosen folder.

Options:
  -p, --port PORT   Loopback TCP port to listen on (default: 8765)
  -h, --help        Show this help text and exit
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    -p|--port)
      PORT="${2:-}"
      shift 2
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

if ! [[ "$PORT" =~ ^[0-9]+$ ]] || (( PORT < 1024 || PORT > 65535 )); then
  echo "Invalid port: $PORT (expected 1024-65535)" >&2
  exit 1
fi

if ! command -v python3 >/dev/null 2>&1; then
  echo "python3 is required to run images-portal.sh" >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
DOCS_DIR="${REPO_ROOT}/docs"

if [[ ! -f "${DOCS_DIR}/catalog.json" ]]; then
  echo "Missing catalog at ${DOCS_DIR}/catalog.json" >&2
  exit 1
fi

echo "playwithserver Images Portal listening at http://127.0.0.1:${PORT}/"
echo "Press Ctrl+C to stop."

exec python3 - "${DOCS_DIR}" "${PORT}" <<'PY'
import functools
import http.server
import json
import os
import sys
import urllib.parse
import urllib.request

docs_dir = os.path.abspath(sys.argv[1])
port = int(sys.argv[2])

with open(os.path.join(docs_dir, "catalog.json"), encoding="utf-8") as f:
    catalog = json.load(f)

allowed_urls = set()
for entry in catalog.get("entries", []):
    if entry.get("url"):
        allowed_urls.add(entry["url"])
    if entry.get("checksumUrl"):
        allowed_urls.add(entry["checksumUrl"])


class PortalHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/health":
            body = b'{"ok":true,"mode":"local-companion"}'
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        if parsed.path == "/api/proxy":
            qs = urllib.parse.parse_qs(parsed.query)
            target = (qs.get("url") or [""])[0]
            if not target or target not in allowed_urls:
                msg = b"URL not present in docs/catalog.json allowlist"
                self.send_response(403)
                self.send_header("Content-Type", "text/plain; charset=utf-8")
                self.send_header("Content-Length", str(len(msg)))
                self.end_headers()
                self.wfile.write(msg)
                return

            req = urllib.request.Request(
                target,
                headers={"User-Agent": "playwithserver-images-portal/1.0"},
            )
            try:
                with urllib.request.urlopen(req, timeout=30) as upstream:
                    self.send_response(200)
                    ctype = upstream.headers.get("Content-Type", "application/octet-stream")
                    clen = upstream.headers.get("Content-Length")
                    self.send_header("Content-Type", ctype)
                    if clen:
                        self.send_header("Content-Length", clen)
                    self.end_headers()
                    while True:
                        chunk = upstream.read(65536)
                        if not chunk:
                            break
                        self.wfile.write(chunk)
            except Exception as exc:
                msg = f"Upstream error: {exc}".encode("utf-8")
                self.send_response(502)
                self.send_header("Content-Type", "text/plain; charset=utf-8")
                self.send_header("Content-Length", str(len(msg)))
                self.end_headers()
                self.wfile.write(msg)
            return

        super().do_GET()


handler = functools.partial(PortalHandler, directory=docs_dir)
server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
PY
