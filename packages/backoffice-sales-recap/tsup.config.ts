import { defineConfig, Options } from 'tsup'

export default defineConfig((options: Options) => ({
  entry: ['src/index.ts'],
  target: 'esnext',
  dts: true,
  clean: true,
  format: ['esm', 'cjs'],
  esbuildOptions: options => {
    options.banner = {
      //   js: `import { createRequire } from 'module'; const require = createRequire(import.meta.url);`
    }
    options.external = [
      '@mui/material',
      'react',
      'axios',
      'lodash',
      'crypto-js',
      'redux-saga',
      '@emotion/react',
      '@emotion/styled',
      '@reduxjs/toolkit',
      'material-react-table',
      '@tanstack/react-table',
      '@tanstack/react-query',
      '@mui/icons-material',
      'reactstrap',
      'react-hook-form',
      '@mui/x-data-grid',
      'dayjs',
      'lodash'
    ]
  },
  ...options
}))
