import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const distDir = path.join(root, "dist");
const source = path.join(root, "public", "index.html");
const output = path.join(distDir, "index.html");

const apiUrl = (process.env.API_URL || "https://imagegenerator-8nut.onrender.com").replace(/\/$/, "");

fs.mkdirSync(distDir, { recursive: true });

const html = fs.readFileSync(source, "utf8").replaceAll("__API_BASE__", apiUrl);

fs.writeFileSync(output, html);

console.log(`Built ${output}`);
console.log(`API: ${apiUrl}/api/convert`);
