import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "public");
const types = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml"};
const server = http.createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const requested = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const target = path.resolve(root, requested);
  if (!target.startsWith(root + path.sep) && target !== path.join(root, "index.html")) {
    res.writeHead(403); return res.end("Forbidden");
  }
  try {
    const body = await readFile(target);
    res.writeHead(200, {"Content-Type": types[path.extname(target)] || "application/octet-stream", "X-Content-Type-Options":"nosniff"});
    res.end(body);
  } catch {
    res.writeHead(404, {"Content-Type":"text/plain; charset=utf-8"}); res.end("Not found");
  }
});
const port = Number(process.env.PORT || 4173);
server.listen(port, "127.0.0.1", () => console.log(`Retrieval Metrics Lab: http://127.0.0.1:${port}`));
