import fs from "node:fs/promises";
import path from "node:path";
import postcss from "postcss";
async function files(dir) {
  return (
    await Promise.all(
      (await fs.readdir(dir, { withFileTypes: true })).map(async (entry) =>
        entry.isDirectory()
          ? files(path.join(dir, entry.name))
          : [path.join(dir, entry.name)],
      ),
    )
  ).flat();
}
let issues = [];
let checked = 0;
for (const file of await files("src")) {
  if (!/\.(?:jsx?|tsx?|css|json)$/.test(file)) continue;
  const text = await fs.readFile(file, "utf8");
  checked++;
  for (const match of text.matchAll(/["'`(](\/media\/[^"'`\s)]+)["'`)]/g)) {
    try {
      await fs.access("public" + match[1]);
    } catch {
      issues.push(file + ": missing " + match[1]);
    }
  }
  for (const match of text.matchAll(
    /(?:from\s+|import\()["'](@\/[^"']+)["']/g,
  )) {
    const target = "src/" + match[1].slice(2);
    const candidates = [
      target,
      ...[".js", ".jsx", ".ts", ".tsx", ".json"].map((ext) => target + ext),
    ];
    let exists = false;
    for (const name of candidates) {
      try {
        await fs.access(name);
        exists = true;
        break;
      } catch {}
    }
    if (!exists) issues.push(file + ": missing module " + match[1]);
  }
  if (file.endsWith(".css")) {
    const root = postcss.parse(text);
    root.walkRules((rule) => {
      for (const decl of rule.nodes || []) {
        if (
          decl.prop === "-webkit-appearance" &&
          !rule.nodes.some((n) => n.prop === "appearance")
        )
          issues.push(file + ": appearance missing");
        if (
          decl.prop === "-webkit-line-clamp" &&
          !rule.nodes.some((n) => n.prop === "line-clamp")
        )
          issues.push(file + ": line-clamp missing");
        if (
          decl.prop === "vertical-align" &&
          rule.nodes.some((n) => n.prop === "display" && n.value === "block")
        )
          issues.push(file + ": ignored vertical-align");
      }
    });
  }
}
if (issues.length) {
  console.error(issues.join("\n"));
  process.exit(1);
}
console.log(
  `PASS: ${checked} source files; local media/imports, CSS parsing and compatibility checks.`,
);
