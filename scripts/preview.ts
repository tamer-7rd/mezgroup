import { createReadStream, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { defaultLocale } from "../app/config/locales.ts";

// Serve the built files only, including a real 404 response for missing assets.
const root = "build/client";
const files = new Set(
  readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name)),
);
const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".data": "text/x-script; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
};

createServer((request, response) => {
  const url = new URL(request.url ?? "/", "http://127.0.0.1");
  const path = url.pathname;
  if (path === "/") {
    response.writeHead(308, { Location: `/${defaultLocale}${url.search}` }).end();
    return;
  }

  const direct = root + path;
  const index = direct.replace(/\/$/, "") + "/index.html";
  if (path.endsWith("/") && files.has(index)) {
    response.writeHead(308, { Location: path.slice(0, -1) + url.search }).end();
    return;
  }
  const file = files.has(direct) ? direct : index;
  const found = files.has(file);
  const output = found ? file : join(root, "404.html");
  response.statusCode = found ? 200 : 404;
  response.setHeader("Content-Type", types[extname(output)] ?? "application/octet-stream");
  createReadStream(output).on("error", () => response.destroy()).pipe(response);
}).listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173"));
