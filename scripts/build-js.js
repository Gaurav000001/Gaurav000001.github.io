import { build, context } from "esbuild";

const banner = `/*
 * AUTO-GENERATED FILE - do not edit directly.
 * Source: scripts/main.js and scripts/modules/*.js
 * Rebuild with: npm run build
 */`;

const options = {
  entryPoints: ["scripts/main.js"],
  bundle: true,
  format: "iife",
  target: ["es2018"],
  outfile: "scripts/index.js",
  banner: { js: banner },
  logLevel: "info",
};

if (process.argv.includes("--watch")) {
  const buildContext = await context(options);
  await buildContext.watch();
  console.log("Watching scripts/main.js and its imports...");
} else {
  await build(options);
  console.log("Built scripts/index.js");
}
