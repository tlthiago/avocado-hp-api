import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  outDir: "dist",
  format: ["esm"],
  target: "node24",
  sourcemap: true,
  clean: true,
  minify: true,
  splitting: false,
  treeshake: true,
  dts: false,
  skipNodeModulesBundle: true,
  keepNames: true,
  platform: "node",
});
