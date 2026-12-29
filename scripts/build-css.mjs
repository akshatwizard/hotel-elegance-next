// Builds public/assets/css/site.min.css: Bootstrap, the icons and style.css with
// every rule and icon the site does not use left out.
//
// Runs before each `npm run build`. `npm run dev` loads the full files instead,
// so a new class or icon works at once while editing. Edit style.css, never the
// generated file.
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PurgeCSS } from "purgecss";
import subsetFont from "subset-font";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CSS = path.join(ROOT, "public/assets/css");
const OUT = path.join(CSS, "site.min.css");
const read = (file) => readFile(path.join(CSS, file), "utf8");

// Blog posts and nearby places are written in the admin panel, so their markup
// cannot be scanned here. Keep what an editor may reasonably use.
const EDITOR_CLASSES = [
  /^(container|row|col|table|img|figure|list|blockquote|btn|alert|badge|card|ratio|lead|small|mark)(-|$)/,
  /^(text|fw|fst|fs|lh|float|align|border|rounded|shadow|bg|d|w|h|m|mt|mb|ms|me|mx|my|p|pt|pb|ps|pe|px|py|g|gx|gy)-/,
];
const EDITOR_TAGS =
  "a abbr address article aside b blockquote br caption cite code dd del details dfn div dl dt em figcaption figure " +
  "h1 h2 h3 h4 h5 h6 hr i iframe img ins kbd li mark ol p picture pre q s samp section small span strike strong sub " +
  "summary sup table tbody td tfoot th thead tr u ul var video";

async function sourceFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries
    .filter((e) => e.isFile() && /\.(js|jsx|mjs)$/.test(e.name))
    .map((e) => path.join(e.parentPath, e.name));
}

async function icons(source, style) {
  const css = await read("vendor/remixicon.css");
  const used = new Set(source.match(/\bri-[a-z0-9-]+/g) ?? []);
  const rules = [];
  let glyphs = "";
  for (const name of used) {
    const code = css.match(new RegExp(`\\.${name}:before\\s*\\{\\s*content:\\s*"\\\\([0-9a-f]+)"`))?.[1];
    if (!code) throw new Error(`Icon "${name}" is not in remixicon.css`);
    glyphs += String.fromCodePoint(parseInt(code, 16));
    rules.push(`.${name}:before{content:"\\${code}"}`);
  }
  // style.css also draws some icons itself, such as list bullets.
  for (const [, code] of style.matchAll(/content:\s*"\\([ef][0-9a-f]{3})"/gi)) {
    glyphs += String.fromCodePoint(parseInt(code, 16));
  }
  const full = await readFile(path.join(ROOT, "public/assets/fonts/icon/remixicon117c.woff2"));
  const font = await subsetFont(full, glyphs, { targetFormat: "woff2" });
  return `@font-face{font-family:"remixicon";src:url("data:font/woff2;base64,${font.toString("base64")}") format("woff2");font-display:block}
[class^="ri-"],[class*=" ri-"]{font-family:"remixicon"!important;font-style:normal;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
${rules.join("\n")}`;
}

const files = await sourceFiles(path.join(ROOT, "src"));
const source = (await Promise.all(files.map((f) => readFile(f, "utf8")))).join("\n");

const trim = async (raw) => {
  const [{ css }] = await new PurgeCSS().purge({
    content: [{ raw: source, extension: "jsx" }, { raw: `${EDITOR_TAGS} html body main`, extension: "txt" }],
    css: [{ raw }],
    // Whole words, including Tailwind-style names such as md:w-1/2.
    defaultExtractor: (text) => text.match(/[A-Za-z0-9_-][\w:/.%-]*/g)?.flatMap((w) => [w, w.replace(/[.:]+$/, "")]) ?? [],
    safelist: { standard: EDITOR_CLASSES },
  });
  return css;
};

const [bootstrap, style] = await Promise.all([read("vendor/bootstrap.min.css"), read("style.css")]);
const joined = [
  await trim(bootstrap.replace(/@charset[^;]+;/, "")),
  await icons(source, style),
  await trim(style),
].join("\n");

// Rules are left exactly as written; only comments and spare spaces go.
const code = joined.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/ ?([{};]) ?/g, "$1");
await writeFile(OUT, code);
console.log(`site.min.css: ${Math.round(code.length / 1024)} KB`);
