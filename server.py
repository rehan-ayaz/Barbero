"""Local preview server for the Barbero static website.

Serves all local files with explicit web MIME types, clean URL redirects,
and HTTP Range support for smooth HTML5 video playback and seeking.
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
import argparse
import os
import re

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))

MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".htm": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".mp4": "video/mp4",
    ".webm": "video/webm",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".eot": "application/vnd.ms-fontobject",
}

ROUTE_REDIRECTS = {
    "/index.html": "/",
    "/about": "/about/",
    "/about.html": "/about/",
    "/services": "/services/",
    "/services.html": "/services/",
    "/reviews": "/reviews/",
    "/reviews.html": "/reviews/",
    "/team": "/team/",
    "/team.html": "/team/",
    "/gallery": "/gallery/",
    "/gallery.html": "/gallery/",
    "/booking": "/booking/",
    "/booking.html": "/booking/",
    "/blog": "/blog/",
    "/blog.html": "/blog/",
    "/blog-single": "/blog-single/",
    "/blog-single.html": "/blog-single/",
}


class BarberoHandler(SimpleHTTPRequestHandler):
    def guess_type(self, path):
        _, ext = os.path.splitext(path.lower())
        return MIME_TYPES.get(ext, super().guess_type(path))

    def _cache_control(self, path):
        rel = os.path.relpath(path, self.directory).replace("\\", "/")
        ext = os.path.splitext(path)[1].lower()
        if rel.startswith("assets/"):
            return "public, max-age=31536000, immutable"
        if ext in {".html", ".htm", ".txt", ""}:
            return "no-cache"
        return "public, max-age=86400"

    def send_head(self):
        raw_path, sep, query = self.path.partition("?")
        redirect_target = ROUTE_REDIRECTS.get(raw_path)
        if redirect_target:
            location = f"{redirect_target}{sep}{query}" if sep else redirect_target
            self.send_response(301)
            self.send_header("Location", location)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None

        path = self.translate_path(self.path)
        if os.path.isdir(path):
            index = os.path.join(path, "index.html")
            if os.path.exists(index):
                path = index
        if not os.path.isfile(path):
            return super().send_head()

        cache_control = self._cache_control(path)
        range_header = self.headers.get("Range")
        if not range_header:
            f = open(path, "rb")
            fs = os.fstat(f.fileno())
            self.send_response(200)
            self.send_header("Content-Type", self.guess_type(path))
            self.send_header("Content-Length", str(fs.st_size))
            self.send_header("Accept-Ranges", "bytes")
            self.send_header("Cache-Control", cache_control)
            self.end_headers()
            return f

        match = re.fullmatch(r"bytes=(\d*)-(\d*)", range_header.strip())
        f = open(path, "rb")
        file_size = os.fstat(f.fileno()).st_size
        start_s, end_s = match.groups() if match else ("", "")
        if start_s:
            start = int(start_s)
            end = int(end_s) if end_s else file_size - 1
        else:
            start = max(0, file_size - int(end_s)) if end_s else file_size
            end = file_size - 1
        if start >= file_size or end < start:
            f.close()
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{file_size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None
        end = min(end, file_size - 1)
        length = end - start + 1

        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
        self.send_header("Content-Length", str(length))
        self.send_header("Cache-Control", cache_control)
        self.end_headers()
        if self.command != "HEAD":
            f.seek(start)
        self._range_remaining = length
        return f

    def send_error(self, code, message=None, explain=None):
        if code == 404:
            pathname = self.path.partition("?")[0]
            ext = os.path.splitext(pathname)[1].lower()
            not_found_path = os.path.join(self.directory, "404.html")
            if ext in {"", ".html", ".htm"} and os.path.isfile(not_found_path):
                with open(not_found_path, "rb") as f:
                    body = f.read()
                self.send_response(404, "Not Found")
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.send_header("Cache-Control", "no-cache")
                self.end_headers()
                if self.command != "HEAD":
                    self.wfile.write(body)
                return
        super().send_error(code, message, explain)

    def copyfile(self, source, outputfile):
        remaining = getattr(self, "_range_remaining", None)
        try:
            if remaining is None:
                return super().copyfile(source, outputfile)
            while remaining > 0:
                chunk = source.read(min(64 * 1024, remaining))
                if not chunk:
                    break
                outputfile.write(chunk)
                remaining -= len(chunk)
        except ConnectionError:
            # Media players cancel the current range when seeking or navigating.
            pass
        finally:
            self._range_remaining = None


class BarberoHTTPServer(ThreadingHTTPServer):
    request_queue_size = 128
    allow_reuse_address = True


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("port", nargs="?", type=int, default=8080)
    parser.add_argument("--directory", default=os.path.join(ROOT_DIR, "dist"))
    options = parser.parse_args()
    if not os.path.isdir(options.directory):
        parser.error(f"Website directory does not exist: {options.directory}")

    handler = partial(BarberoHandler, directory=options.directory)
    with BarberoHTTPServer(("127.0.0.1", options.port), handler) as server:
        print(f"Serving Barbero locally at http://127.0.0.1:{server.server_port}/")
        server.serve_forever()
