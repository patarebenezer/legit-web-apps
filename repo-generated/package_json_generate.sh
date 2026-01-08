author_file="$1"
packages_name="$2"

if [ -z "$author_file" ]; then
    author_file="Legit Dev"
fi

if [ -z "$packages_name" ]; then
    packages_name="$3"
fi

package_json_content='{
  "name": "'@$packages_name'",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "sideEffects": false,
  "private": true,
  "files": [
    "dist/**"
  ],
  "scripts": {
    "postinstall": "npx tsc --declaration",
    "test": "jest -u",
    "build": "tsup --minify",
    "dev": "tsup --watch",
    "lint": "TIMING=1 eslint src --fix",
    "clean": "rm -rf .turbo && rm -rf node_modules && rm -rf dist"
  },
  "author": "'$author_file'",
  "license": "ISC",
  "dependencies": {},
  "devDependencies": {
    "eslint": "^8.48.0",
    "@types/react": "18.0.17",
    "dts-cli": "^1.6.3",
    "tsup": "^6.5.0"
  },
  "peerDependencies": {
    "react": "18.2.0"
  }
}
'

echo "$package_json_content" > package.json