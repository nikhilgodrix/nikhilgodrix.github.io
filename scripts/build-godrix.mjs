// Builds the portfolio for godrixmobility.com and writes it into the Godrix website folder.
//
//   npm run build:godrix                       -> ../Godrix Website (E:\Apps\Godrix Website)
//   node scripts/build-godrix.mjs "D:/other"   -> another copy of the site
//
// It writes:
//   nikhil-teltumbade.html            only the part between the site header and footer
//                                     (<!--/ga-a:head--> … <!--ga-a:foot-->), pre-rendered to HTML,
//                                     plus one stylesheet and one script tag. Header, footer, title,
//                                     meta, canonical and JSON-LD stay as they are.
//   assets/portfolio/portfolio.js     React app that hydrates the page
//   assets/portfolio/portfolio.css    godrix-ui + layout, recoloured to the Godrix palette, scoped to .pfg
//   assets/portfolio/Nikhil-Teltumbade-CV.pdf
import { build } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const site = resolve(root, process.argv[2] || "../Godrix Website");
const page = resolve(site, "nikhil-teltumbade.html");
if (!existsSync(page)) { console.error(`Not found: ${page}\nPass the Godrix website folder: node scripts/build-godrix.mjs "E:/Apps/Godrix Website"`); process.exit(1); }

const quiet = { configFile: false, root, logLevel: "warn", plugins: [react()] };

// 1. Browser bundle (fixed file names; the page adds ?v= for cache busting).
await build({
  ...quiet,
  build: {
    outDir: "dist-godrix", emptyOutDir: true, cssCodeSplit: false, copyPublicDir: false,
    rollupOptions: {
      input: resolve(root, "src/main-godrix.tsx"),
      output: { format: "es", entryFileNames: "portfolio.js", chunkFileNames: "portfolio-[name].js", assetFileNames: "portfolio[extname]" },
    },
  },
});

// 2. Server bundle, used once here to pre-render the HTML.
await build({ ...quiet, build: { ssr: resolve(root, "src/entry-server.tsx"), outDir: "dist-ssr", emptyOutDir: true, copyPublicDir: false } });
const { render } = await import(pathToFileURL(resolve(root, "dist-ssr/entry-server.js")).href + `?t=${Date.now()}`);
const html = render();

// 3. CSS: drop font imports (the site loads Mona Sans + Martian Mono), map the Interceptor kit's fixed
//    colours to the Godrix palette, and scope every .pf- rule under .pfg.
const MAP = {
  fc4f00: "9CC1EE", ff7a3d: "BBD5F5", b33800: "5E86BA", b23a02: "5E86BA", "6b2604": "3B5F8F", "2a1406": "1A3D6B",
  dddddd: "F4EFE6", "1f1f1f": "1D416F", "3b3b3b": "3B5F8F", "7b7b7b": "A9B0B8", "050505": "071D3D", "0b0b0b": "08214A",
  "141414": "12345F", "000000": "04122A", "555555": "5A6F8C", "9a9a9a": "B8BEC6", b9b9b9: "C9CED5",
};
let css = readFileSync(resolve(root, "dist-godrix/portfolio.css"), "utf8");
css = css.replace(/@import\s*(url\()?["'][^"']*(fontshare|googleapis)[^"']*["']\)?[^;]*;/g, "");
css = css.replace(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F])/g, (m, h) => {
  let hex = h.toLowerCase(), alpha = "";
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
  if (hex.length === 8) { alpha = hex.slice(6); hex = hex.slice(0, 6); }
  return MAP[hex] ? `#${MAP[hex]}${alpha}` : m;
});
css = css.replace(/(^|[{}])([^{}@]+)\{/g, (m, brace, sel) => {
  const scoped = sel.split(",").map((s) => (/^\s*\.pf-/.test(s) ? s.replace(/^(\s*)/, "$1.pfg ") : s)).join(",");
  return `${brace}${scoped}{`;
});

// 4. Write assets.
const out = resolve(site, "assets/portfolio");
mkdirSync(out, { recursive: true });
writeFileSync(resolve(out, "portfolio.css"), css);
copyFileSync(resolve(root, "dist-godrix/portfolio.js"), resolve(out, "portfolio.js"));
copyFileSync(resolve(root, "public/Nikhil-Teltumbade-CV.pdf"), resolve(out, "Nikhil-Teltumbade-CV.pdf"));

// 5. Update the page between the site's header and footer markers.
const v = new Date().toISOString().slice(0, 16).replace(/\D/g, "");
let doc = readFileSync(page, "utf8");
const a = doc.indexOf("<!--/ga-a:head-->"), b = doc.indexOf("<!--ga-a:foot-->");
if (a < 0 || b < 0) throw new Error("Header/footer markers (<!--/ga-a:head--> / <!--ga-a:foot-->) not found in nikhil-teltumbade.html");
doc = doc.slice(0, a + "<!--/ga-a:head-->".length) + `\n<main id="main"><div id="pf-root">${html}</div></main>\n` + doc.slice(b);
doc = doc.replace(/\s*<!--pf-->[\s\S]*?<!--\/pf-->/g, "");
doc = doc.replace("</head>", `<!--pf--><link rel="stylesheet" href="assets/portfolio/portfolio.css?v=${v}"><!--/pf--></head>`);
doc = doc.replace("</body>", `<!--pf--><script type="module" src="assets/portfolio/portfolio.js?v=${v}"></script><!--/pf-->\n</body>`);
// Structured data: add GitHub and the engineering topics to the existing Person entry.
doc = doc.replace('"sameAs": ["https://www.linkedin.com/in/nikheil-teltumbade-41b349a2/"]', '"sameAs": ["https://www.linkedin.com/in/nikheil-teltumbade-41b349a2/", "https://github.com/nikhilgodrix"]');
doc = doc.replace('"knowsAbout": ["AI automation", "AI assistants", "Prompt engineering", "Software development"]', '"knowsAbout": ["AI automation", "AI assistants", "Prompt engineering", "Software development", "Full-stack engineering", "Trading platforms", "PostgreSQL", "MCP servers"]');
writeFileSync(page, doc);

console.log(`Wrote ${page}\n      ${out}\\portfolio.js, portfolio.css, Nikhil-Teltumbade-CV.pdf  (v=${v})`);
