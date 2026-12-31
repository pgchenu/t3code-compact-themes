#!/usr/bin/env node
// Builds src/ into themes/.
//   node build.mjs           write the theme files
//   node build.mjs --check   write nothing, fail when themes/ is out of date
//
// src/themes.json lists the themes: source folder, id and display name. The output file is named
// after the display name. Each theme is src/base.css, then its own skin.css if it has one, with the
// colors of its palette.json.
import * as fs from "node:fs";

const MAX_CSS = 100_000;
const at = (path) => new URL(path, import.meta.url);
const read = (path) => fs.readFileSync(at(path), "utf8").replaceAll("\r\n", "\n");
const json = (path) => {
  try {
    return JSON.parse(read(path));
  } catch (error) {
    throw new Error(`${path}: ${error.message}`);
  }
};

function build({ source, id, name }) {
  const { light, dark, syntax } = json(`src/${source}/palette.json`);
  const skin = `src/${source}/skin.css`;
  const parts = [read("src/base.css")];
  if (fs.existsSync(at(skin))) parts.push(read(skin));
  return {
    version: 1,
    id,
    name,
    appearance: "light",
    colors: light,
    variants: { dark },
    syntax,
    css: `${parts.map((part) => part.trim()).join("\n\n")}\n`,
  };
}

// What can be checked without the app. The app applies its own, stricter checks on import.
function problems(theme, roles) {
  const found = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(theme.id ?? "")) found.push("id must be lower-case words joined by hyphens");
  if (!/[a-z0-9]/i.test(theme.name ?? "")) found.push("name is missing");
  for (const [label, colors] of [["light", theme.colors], ["dark", theme.variants.dark]]) {
    if (!colors) {
      found.push(`${label} colors are missing`);
      continue;
    }
    for (const role of roles) if (!(role in colors)) found.push(`${label}: ${role} is missing`);
    for (const [role, value] of Object.entries(colors)) {
      if (!/^#([0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) found.push(`${label}: ${role} is not a hex color`);
    }
  }
  if (theme.css.length > MAX_CSS) found.push(`css has ${theme.css.length} characters, the limit is ${MAX_CSS}`);
  // Without comments and inline images, whose SVG may hold a url(#id) of its own.
  const code = theme.css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/url\("data:[^"]*"\)/g, "");
  if (/@import/i.test(code)) found.push("css uses @import");
  if (/image-set\(/i.test(code)) found.push("css uses image-set()");
  if (/url\((?!\s*["']?(?:data:|#))/i.test(code)) found.push("css has a url() that is not data: or #id");
  if (code.split("{").length !== code.split("}").length) found.push("css braces do not match");
  return found;
}

const args = process.argv.slice(2);
if (args.some((arg) => arg !== "--check")) {
  console.error("usage: node build.mjs [--check]");
  process.exit(2);
}
const check = args.includes("--check");
const errors = [];
const output = new Map();
const themes = json("src/themes.json").map(build);
// Every palette must define the same roles.
const roles = new Set(themes.flatMap((theme) => [theme.colors, theme.variants.dark].flatMap((colors) => Object.keys(colors ?? {}))));

for (const theme of themes) {
  const file = `${(theme.name ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.json`;
  errors.push(...problems(theme, roles).map((problem) => `${file}: ${problem}`));
  if (output.has(file) || themes.some((other) => other !== theme && other.id === theme.id)) errors.push(`${file}: name or id is used twice`);
  output.set(file, `${JSON.stringify(theme, null, 2)}\n`);
}

const present = fs.existsSync(at("themes/")) ? fs.readdirSync(at("themes/")).filter((file) => file.endsWith(".json")) : [];
const extra = present.filter((file) => !output.has(file));
if (check) {
  for (const [file, text] of output) {
    if (!present.includes(file) || read(`themes/${file}`) !== text) errors.push(`themes/${file} is out of date, run: node build.mjs`);
  }
  for (const file of extra) errors.push(`themes/${file} does not belong to any theme in src/themes.json`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
if (!check) {
  fs.mkdirSync(at("themes/"), { recursive: true });
  for (const [file, text] of output) fs.writeFileSync(at(`themes/${file}`), text);
  for (const file of extra) fs.rmSync(at(`themes/${file}`));
}
for (const theme of themes) console.log(`${theme.name.padEnd(8)} ${theme.id.padEnd(18)} css ${theme.css.length} of ${MAX_CSS}`);
console.log(check ? "themes/ is up to date" : `wrote ${output.size} files to themes/`);
