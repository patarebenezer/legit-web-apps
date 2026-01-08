import { defineConfig, Options } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: ['src/index.ts'],
  target: 'esnext',
  dts: true,
  clean: true,
  // minify: false,
  format: ['esm', 'cjs'],
  // watch: true,
  esbuildOptions: (options) => {
    options.banner = {
      //   js: `import { createRequire } from 'module'; const require = createRequire(import.meta.url);`
    };
    options.external = [
      'react',
      'axios',
      'react-toastify',
      '@reduxjs/toolkit',
      'crypto-js',
    ];
  },
  ...options,
}));
