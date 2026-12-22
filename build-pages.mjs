import { build } from "esbuild";
import { readFileSync, writeFileSync, readdirSync, cpSync } from "node:fs";
await build({
  entryPoints: ["standalone.tsx"],
  bundle: true,
  minify: true,
  outfile: "docs/app.js",
  define: { "process.env.NEXT_PUBLIC_STATIC": '"1"' },
});
const css = readdirSync(".next/static/css")
  .filter((f) => f.endsWith(".css"))
  .map((f) => readFileSync(".next/static/css/" + f, "utf8"))
  .join("\n");
writeFileSync(
  "docs/app.css",
  css.replace(/(\/_next\/static\/|\.\.\/)media\//g, "media/"),
);
cpSync(".next/static/media", "docs/media", { recursive: true });
