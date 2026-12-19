// Stores invitations as JSON files in ./data and serves the built site.
import http from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import path from "node:path";

const root = import.meta.dirname, dist = path.join(root, "dist");
const data = process.env.DATA_DIR || path.join(root, "data");
const MAX = 12 * 1024 * 1024;
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png" };
const send = (res, code, body, type = "application/json") => {
  res.writeHead(code, { "Content-Type": type });
  res.end(body);
};
await mkdir(data, { recursive: true });

http.createServer(async (req, res) => {
  const url = req.url.split("?")[0];
  try {
    if (req.method === "POST" && url === "/api/invitations") {
      const chunks = [];
      let size = 0;
      for await (const c of req) {
        size += c.length;
        if (size > MAX) return send(res, 413, '{"error":"Too large"}');
        chunks.push(c);
      }
      const d = JSON.parse(Buffer.concat(chunks));
      if (!d?.details || !Array.isArray(d.functions) || (d.music && !String(d.music).startsWith("data:audio/")))
        return send(res, 400, '{"error":"Invalid invitation"}');
      const id = randomBytes(9).toString("base64url");
      await writeFile(path.join(data, id + ".json"), JSON.stringify(d));
      return send(res, 201, JSON.stringify({ id }));
    }
    const match = url.match(/^\/api\/invitations\/([\w-]{12})$/);
    if (match) return send(res, 200, await readFile(path.join(data, match[1] + ".json")));
    if (url.startsWith("/api/")) return send(res, 404, "{}");
    let file = path.join(dist, path.normalize(url));
    if (!file.startsWith(dist) || !path.extname(file)) file = path.join(dist, "index.html");
    send(res, 200, await readFile(file), types[path.extname(file)] || "application/octet-stream");
  } catch {
    send(res, 404, '{"error":"Not found"}');
  }
}).listen(process.env.PORT || 3001, () => console.log("Server on port " + (process.env.PORT || 3001)));
