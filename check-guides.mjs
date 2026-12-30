// Runs before every build so a broken guide link never goes live.
import fs from "node:fs";
import path from "node:path";

const problems = [];
for (const f of fs.readdirSync("content/guides").filter((f) => f.endsWith(".json"))) {
  let g;
  try {
    g = JSON.parse(fs.readFileSync(path.join("content/guides", f), "utf8"));
  } catch {
    problems.push(`${f}: the file is not valid JSON`);
    continue;
  }
  if (!g.title) problems.push(`${f}: title is missing`);
  if (g.link && !/^https:\/\//.test(g.link)) problems.push(`${f}: link must start with https://`);
  for (const key of ["pdf", "cover"]) {
    if (g[key] && g[key].startsWith("/") && !fs.existsSync(path.join("public", decodeURI(g[key]))))
      problems.push(`${f}: ${key} file not found at public${g[key]}`);
  }
}
if (problems.length) {
  console.error("Fix these before publishing:\n" + problems.join("\n"));
  process.exit(1);
}
console.log("Guides OK");
