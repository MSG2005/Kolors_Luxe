import fs from "node:fs/promises";
import path from "node:path";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";
async function files(dir) {
  return (
    await Promise.all(
      (await fs.readdir(dir, { withFileTypes: true })).map(async (e) =>
        e.isDirectory()
          ? files(path.join(dir, e.name))
          : [path.join(dir, e.name)],
      ),
    )
  ).flat();
}
const content = (
  await Promise.all(
    (await files("src"))
      .filter((f) => /\.(jsx?|tsx?)$/.test(f))
      .map((f) => fs.readFile(f, "utf8")),
  )
).join("\n");
await fs.mkdir("public/styles", { recursive: true });
for (const page of ["home", "body-glow", "glow-hub", "hair-care", "travel"]) {
  const root = postcss.parse(
    await fs.readFile(`src/styles/pages/${page}.css`, "utf8"),
  );
  root.walkRules((rule) => {
    if (rule.parent.type === "atrule" && /keyframes$/.test(rule.parent.name))
      return;
    const selectors = rule.selectors.filter((selector) => {
      let classes = [];
      try {
        selectorParser((s) =>
          s.walkClasses((c) => classes.push(c.value)),
        ).processSync(selector);
      } catch {
        return true;
      }
      return !classes.length || classes.every((c) => content.includes(c));
    });
    if (!selectors.length) {
      rule.remove();
      return;
    }
    rule.selectors = selectors;
  });
  root.walkAtRules((a) => {
    if (a.nodes && !a.nodes.length) a.remove();
  });
  root.walk((n) => {
    n.raws.before = "";
    n.raws.after = "";
    if (n.type === "decl") n.raws.between = ":";
    if (n.type === "rule" || n.type === "atrule") n.raws.between = "";
  });
  await fs.writeFile(`public/styles/${page}.css`, root.toString());
}
for (const file of ["theme", "fonts"])
  await fs.copyFile(`src/styles/${file}.css`, `public/styles/${file}.css`);
let html = await fs.readFile("index.html", "utf8");
html = html.replace(
  /(<style data-shared-theme>)[\s\S]*?(<\/style>)/,
  `$1${await fs.readFile("src/styles/theme.css", "utf8")}$2`,
);
html = html.replace(
  /(<style data-shared-fonts>)[\s\S]*?(<\/style>)/,
  `$1${await fs.readFile("src/styles/fonts.css", "utf8")}$2`,
);
const media = JSON.parse(await fs.readFile("src/config/media.json", "utf8"));
html = html.replace(
  /const heroes\s*=\s*\{[\s\S]*?\};/,
  `const heroes=${JSON.stringify({ ...Object.fromEntries(Object.entries(media).map(([k, v]) => [k, v.hero])), homeMobile: media.home.heroMobile })};`,
);
await fs.writeFile("index.html", html);
console.log(
  "Prepared brand theme, local fonts and page styles; removed unused utility selectors.",
);
