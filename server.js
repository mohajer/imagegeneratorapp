import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const API_URL = process.env.API_URL || "https://imagegenerator-8nut.onrender.com";
const PORT = Number(process.env.PORT) || 3000;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

const publicDir = path.join(__dirname, "public");
const indexHtml = fs.readFileSync(path.join(publicDir, "index.html"), "utf8").replaceAll(
  "__API_BASE__",
  "",
);

app.get("/", (_req, res) => {
  res.type("html").send(indexHtml);
});

app.use(express.static(publicDir, { index: false }));

app.use("/api", async (req, res) => {
  const url = `${API_URL}${req.originalUrl}`;

  try {
    const headers = {};
    if (req.headers["content-type"]) {
      headers["content-type"] = req.headers["content-type"];
    }

    const upstream = await fetch(url, {
      method: req.method,
      headers,
      body: req.method === "GET" || req.method === "HEAD" ? undefined : req,
      duplex: "half",
    });

    res.status(upstream.status);
    upstream.headers.forEach((value, key) => {
      if (key === "transfer-encoding") return;
      res.setHeader(key, value);
    });

    const buffer = Buffer.from(await upstream.arrayBuffer());
    res.send(buffer);
  } catch (error) {
    res.status(502).json({ error: error.message || "Upstream request failed." });
  }
});

app.listen(PORT, () => {
  console.log(`Image app: http://localhost:${PORT}`);
});
