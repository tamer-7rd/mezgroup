import { createReadStream, readdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { defaultLocale } from "../app/config/locales.ts";

// Serve the built files only, including a real 404 response for missing assets.
const root = "build/client";
const port = Number(process.env.PORT ?? 4173);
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
  // Safari plays video only from servers that answer byte-range requests, as static hosts do.
  const range = found && /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? "");
  if (range) {
    const size = statSync(output).size;
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end) {
      response.writeHead(416, { "Content-Range": `bytes */${size}` }).end();
      return;
    }
    response.writeHead(206, { "Accept-Ranges": "bytes", "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": end - start + 1 });
    createReadStream(output, { start, end }).on("error", () => response.destroy()).pipe(response);
    return;
  }
  if (found) response.setHeader("Accept-Ranges", "bytes");
  createReadStream(output).on("error", () => response.destroy()).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}`));
