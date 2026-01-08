// tsup.config.ts
import { defineConfig } from "tsup";
var tsup_config_default = defineConfig((options) => ({
  entry: ["src/index.ts"],
  target: "esnext",
  dts: true,
  clean: true,
  format: ["esm", "cjs"],
  esbuildOptions: (options2) => {
    options2.banner = {};
    options2.external = [
      "@mui/material",
      "react",
      "axios",
      "lodash",
      "crypto-js",
      "redux-saga",
      "@emotion/react",
      "@emotion/styled",
      "@reduxjs/toolkit",
      "material-react-table",
      "@tanstack/react-table",
      "@tanstack/react-query",
      "@mui/icons-material",
      "reactstrap",
      "react-hook-form"
    ];
  },
  ...options
}));
export {
  tsup_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidHN1cC5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCB7IGRlZmluZUNvbmZpZywgT3B0aW9ucyB9IGZyb20gJ3RzdXAnO1xuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoKG9wdGlvbnM6IE9wdGlvbnMpID0+ICh7XG4gIGVudHJ5OiBbJ3NyYy9pbmRleC50cyddLFxuICB0YXJnZXQ6ICdlc25leHQnLFxuICBkdHM6IHRydWUsXG4gIGNsZWFuOiB0cnVlLFxuICBmb3JtYXQ6IFsnZXNtJywgJ2NqcyddLFxuICBlc2J1aWxkT3B0aW9uczogKG9wdGlvbnMpID0+IHtcbiAgICBvcHRpb25zLmJhbm5lciA9IHtcbiAgICAgIC8vICAganM6IGBpbXBvcnQgeyBjcmVhdGVSZXF1aXJlIH0gZnJvbSAnbW9kdWxlJzsgY29uc3QgcmVxdWlyZSA9IGNyZWF0ZVJlcXVpcmUoXCJmaWxlOi8vL1VzZXJzL3ByYXN0b3dvYWRpL015L0Rldi9NeUFwcE9uV29yay9sZWdpdC13ZWItYXBwcy1kZXZlbG9wbWVudC9wYWNrYWdlcy1wcnBvL3BycG8tbWFzdGVyZGF0YS90c3VwLmNvbmZpZy50c1wiKTtgXG4gICAgfTtcbiAgICBvcHRpb25zLmV4dGVybmFsID0gW1xuICAgICAgJ0BtdWkvbWF0ZXJpYWwnLFxuICAgICAgJ3JlYWN0JyxcbiAgICAgICdheGlvcycsXG4gICAgICAnbG9kYXNoJyxcbiAgICAgICdjcnlwdG8tanMnLFxuICAgICAgJ3JlZHV4LXNhZ2EnLFxuICAgICAgJ0BlbW90aW9uL3JlYWN0JyxcbiAgICAgICdAZW1vdGlvbi9zdHlsZWQnLFxuICAgICAgJ0ByZWR1eGpzL3Rvb2xraXQnLFxuICAgICAgJ21hdGVyaWFsLXJlYWN0LXRhYmxlJyxcbiAgICAgICdAdGFuc3RhY2svcmVhY3QtdGFibGUnLFxuICAgICAgJ0B0YW5zdGFjay9yZWFjdC1xdWVyeScsXG4gICAgICAnQG11aS9pY29ucy1tYXRlcmlhbCcsXG4gICAgICAncmVhY3RzdHJhcCcsXG4gICAgICAncmVhY3QtaG9vay1mb3JtJyxcbiAgICBdO1xuICB9LFxuICAuLi5vcHRpb25zLFxufSkpO1xuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFBLFNBQVMsb0JBQTZCO0FBRXRDLElBQU8sc0JBQVEsYUFBYSxDQUFDLGFBQXNCO0FBQUEsRUFDakQsT0FBTyxDQUFDLGNBQWM7QUFBQSxFQUN0QixRQUFRO0FBQUEsRUFDUixLQUFLO0FBQUEsRUFDTCxPQUFPO0FBQUEsRUFDUCxRQUFRLENBQUMsT0FBTyxLQUFLO0FBQUEsRUFDckIsZ0JBQWdCLENBQUNBLGFBQVk7QUFDM0IsSUFBQUEsU0FBUSxTQUFTLENBRWpCO0FBQ0EsSUFBQUEsU0FBUSxXQUFXO0FBQUEsTUFDakI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUEsRUFDQSxHQUFHO0FBQ0wsRUFBRTsiLAogICJuYW1lcyI6IFsib3B0aW9ucyJdCn0K
