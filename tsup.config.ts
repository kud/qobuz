import { defineConfig } from "tsup"

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  target: "node20",
  // Declarations are emitted by tsc (see the build script): tsup's dts bundler
  // needs the TypeScript compiler API, which TypeScript 7 no longer ships.
  dts: false,
  clean: true,
  sourcemap: true,
})
