ts_config_content='{
  "compilerOptions": {
    "jsx": "react-jsx",
    "lib": ["DOM"],
    "target": "ES2020",
    "module": "ESNext",
    "outDir": "./dist",
    "moduleResolution": "node",
    "baseUrl": ".",
  },
  "exclude": ["node_modules", "src/__test__/**/*"],
  "extends": "tsconfig/base.json",
  "include": ["src"]
}
'

echo "$ts_config_content" > tsconfig.json