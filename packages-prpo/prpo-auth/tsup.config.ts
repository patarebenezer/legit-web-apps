import { defineConfig, Options } from 'tsup';

export default defineConfig((options: Options) => ({
  entry: ['src/index.ts'],
  target: 'esnext',
  dts: true,
  clean: true,
  format: ['esm', 'cjs'],
  esbuildOptions: (options) => {
    options.banner = {
      //   js: `import { createRequire } from 'module'; const require = createRequire(import.meta.url);`
    };
    options.external = [
      'react',
      'axios',
      'crypto-js',
      'redux-saga',
      '@reduxjs/toolkit',
      'next-redux-wrapper',
    ];
  },
  ...options,
}));
