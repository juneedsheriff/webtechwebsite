const fs = require("fs");
const path = require("path");

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

const buildDir = path.join(__dirname, "..", "build");
const fromDir = path.join(buildDir, "static");
const toDir = path.join(buildDir, "assets");

if (!fs.existsSync(fromDir)) {
  console.log("No build/static folder; skip path rewrite.");
  process.exit(0);
}

if (fs.existsSync(toDir)) {
  fs.rmSync(toDir, { recursive: true, force: true });
}
fs.renameSync(fromDir, toDir);

const textExt = /\.(html|js|css|json|txt|map)$/i;
for (const file of walk(buildDir)) {
  if (!textExt.test(file)) continue;
  const original = fs.readFileSync(file, "utf8");
  const updated = original
    .replace(/\.\/static\//g, "./assets/")
    .replace(/\/static\/(js|css|media)\//g, "/assets/$1/")
    .replace(/static\/(js|css|media)\//g, "assets/$1/");
  if (updated !== original) {
    fs.writeFileSync(file, updated);
  }
}

console.log("Rewrote build asset paths: static/ -> assets/");
