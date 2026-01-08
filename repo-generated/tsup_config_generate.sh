tsup_config_content='import { defineConfig, Options } from "tsup";

export default defineConfig((options: Options) => ({
  entry: ["src/index.ts"],
  target: "esnext",
  dts: true,
  clean: true,
  // minify: false,
  format: ["esm", "cjs"],
  // watch: true,
  esbuildOptions: option => {
    option.banner = {
      //   js: `import { createRequire } from 'module'; const require = createRequire(import.meta.url);`
    };
    option.external = ["react", "eslint"];
  },
  ...options
}));
'

echo "$tsup_config_content" > tsup.config.ts