import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const ssrDir = resolve(root, "build-ssr");
const outDir = resolve(root, "build");
const site = "https://knightsean00.github.io";

const pages = [
    { name: "home", file: "index.html", path: "/" },
    { name: "projects", file: "projects/index.html", path: "/projects/" },
    { name: "music", file: "music/index.html", path: "/music/" },
    { name: "404", file: "404.html", path: null },
] as const;

execSync("npx vite build --ssr src/entry-server.tsx --outDir build-ssr", { cwd: root, stdio: "inherit" });

try {
    const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);
    for (const page of pages) {
        const file = resolve(outDir, page.file);
        const html = readFileSync(file, "utf8");
        if (!html.includes("<!--app-html-->")) throw new Error(`${page.file}: missing <!--app-html--> marker`);
        writeFileSync(file, html.replace("<!--app-html-->", () => render(page.name)));
    }

    const urls = pages.filter((p) => p.path).map((p) => `  <url><loc>${site}${p.path}</loc></url>`);
    writeFileSync(
        resolve(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    );
} finally {
    rmSync(ssrDir, { recursive: true, force: true });
}
