import fs from "node:fs";
import path from "node:path";
import { lintDocument } from "./linter.mjs";

const target = process.argv[2];
if (!target) {
  console.error("Usage: node src/cli.mjs <file.html> [file.css]");
  process.exit(2);
}

const htmlPath = path.resolve(target);
if (!fs.existsSync(htmlPath)) {
  console.error(`File not found: ${htmlPath}`);
  process.exit(2);
}

const html = fs.readFileSync(htmlPath, "utf8");
const cssPath = process.argv[3] ? path.resolve(process.argv[3]) : null;
const css = cssPath && fs.existsSync(cssPath) ? fs.readFileSync(cssPath, "utf8") : "";

const report = lintDocument({ html, css });
console.log(JSON.stringify(report, null, 2));
if (report.errors > 0) process.exit(1);
