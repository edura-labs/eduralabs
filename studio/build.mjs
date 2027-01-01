import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { join } from "node:path";

const output = process.argv[2] || "studio/dist";
await mkdir(output, { recursive: true });
const chunks = ".next/static/chunks";
const css = (
  await Promise.all(
    (await readdir(chunks))
      .filter((name) => name.endsWith(".css"))
      .map((name) => readFile(join(chunks, name), "utf8")),
  )
).join("\n");
let fonts = "";
for (const family of ["Familjen Grotesk", "Instrument Sans", "Geist Mono"]) {
  const face = css
    .match(/@font-face\{[^}]+\}/g)
    .find(
      (rule) =>
        rule.includes("font-family:" + family + ";") && rule.includes(".p."),
    );
  if (!face) throw Error("Run npm run build first. Missing " + family);
  const file = face.match(/url\(([^)]+)\)/)[1];
  const data = await readFile(join(chunks, file), "base64");
  fonts += face
    .replace(file, "data:font/woff2;base64," + data)
    .replace("font-weight:500;", "font-weight:600;");
}
const logo = await readFile("public/brand/logo.svg", "utf8");
const html = (await readFile("studio/editor.html", "utf8"))
  .replace("<!--brand-->", logo)
  .replace("/*fonts*/", fonts);
await writeFile(join(output, "Eduralabs Studio.html"), html);
