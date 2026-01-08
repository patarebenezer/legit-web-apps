module.exports = {
  root: true,
  // This tells ESLint to load the config from the package `eslint-config-custom`
  extends: ['custom'],
  settings: {
    next: {
      rootDir: ['apps/**/', 'packages/**/', 'packages-esbfinance/**/', 'packages-fooma/**/', 'packages-prpo/**/', 'packages-odoo/**/']
    }
  }
}
