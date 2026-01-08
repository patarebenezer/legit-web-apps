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
      "react-hook-form",
      "@mui/x-data-grid"
    ];
  },
  ...options
}));
export {
  tsup_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidHN1cC5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9faW5qZWN0ZWRfZmlsZW5hbWVfXyA9IFwiL1VzZXJzL2Zpa3JpemFsL1dvcmtzcGFjZXMvbGVnaXQtbmV3L2xlZ2l0LXdlYi1hcHBzL3BhY2thZ2VzL2JhY2tvZmZpY2UtY3VzdG9tZXJsaXN0L3RzdXAuY29uZmlnLnRzXCI7Y29uc3QgX19pbmplY3RlZF9kaXJuYW1lX18gPSBcIi9Vc2Vycy9maWtyaXphbC9Xb3Jrc3BhY2VzL2xlZ2l0LW5ldy9sZWdpdC13ZWItYXBwcy9wYWNrYWdlcy9iYWNrb2ZmaWNlLWN1c3RvbWVybGlzdFwiO2NvbnN0IF9faW5qZWN0ZWRfaW1wb3J0X21ldGFfdXJsX18gPSBcImZpbGU6Ly8vVXNlcnMvZmlrcml6YWwvV29ya3NwYWNlcy9sZWdpdC1uZXcvbGVnaXQtd2ViLWFwcHMvcGFja2FnZXMvYmFja29mZmljZS1jdXN0b21lcmxpc3QvdHN1cC5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcsIE9wdGlvbnMgfSBmcm9tICd0c3VwJztcblxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKChvcHRpb25zOiBPcHRpb25zKSA9PiAoe1xuICBlbnRyeTogWydzcmMvaW5kZXgudHMnXSxcbiAgdGFyZ2V0OiAnZXNuZXh0JyxcbiAgZHRzOiB0cnVlLFxuICBjbGVhbjogdHJ1ZSxcbiAgZm9ybWF0OiBbJ2VzbScsICdjanMnXSxcbiAgZXNidWlsZE9wdGlvbnM6IChvcHRpb25zKSA9PiB7XG4gICAgb3B0aW9ucy5iYW5uZXIgPSB7XG4gICAgICAvLyAgIGpzOiBgaW1wb3J0IHsgY3JlYXRlUmVxdWlyZSB9IGZyb20gJ21vZHVsZSc7IGNvbnN0IHJlcXVpcmUgPSBjcmVhdGVSZXF1aXJlKGltcG9ydC5tZXRhLnVybCk7YFxuICAgIH07XG4gICAgb3B0aW9ucy5leHRlcm5hbCA9IFtcbiAgICAgICdAbXVpL21hdGVyaWFsJyxcbiAgICAgICdyZWFjdCcsXG4gICAgICAnYXhpb3MnLFxuICAgICAgJ2xvZGFzaCcsXG4gICAgICAnY3J5cHRvLWpzJyxcbiAgICAgICdyZWR1eC1zYWdhJyxcbiAgICAgICdAZW1vdGlvbi9yZWFjdCcsXG4gICAgICAnQGVtb3Rpb24vc3R5bGVkJyxcbiAgICAgICdAcmVkdXhqcy90b29sa2l0JyxcbiAgICAgICdtYXRlcmlhbC1yZWFjdC10YWJsZScsXG4gICAgICAnQHRhbnN0YWNrL3JlYWN0LXRhYmxlJyxcbiAgICAgICdAdGFuc3RhY2svcmVhY3QtcXVlcnknLFxuICAgICAgJ0BtdWkvaWNvbnMtbWF0ZXJpYWwnLFxuICAgICAgJ3JlYWN0c3RyYXAnLFxuICAgICAgJ3JlYWN0LWhvb2stZm9ybScsXG4gICAgICAnQG11aS94LWRhdGEtZ3JpZCcsXG4gICAgXTtcbiAgfSxcbiAgLi4ub3B0aW9ucyxcbn0pKTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBMFksU0FBUyxvQkFBNkI7QUFFaGIsSUFBTyxzQkFBUSxhQUFhLENBQUMsYUFBc0I7QUFBQSxFQUNqRCxPQUFPLENBQUMsY0FBYztBQUFBLEVBQ3RCLFFBQVE7QUFBQSxFQUNSLEtBQUs7QUFBQSxFQUNMLE9BQU87QUFBQSxFQUNQLFFBQVEsQ0FBQyxPQUFPLEtBQUs7QUFBQSxFQUNyQixnQkFBZ0IsQ0FBQ0EsYUFBWTtBQUMzQixJQUFBQSxTQUFRLFNBQVMsQ0FFakI7QUFDQSxJQUFBQSxTQUFRLFdBQVc7QUFBQSxNQUNqQjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUEsRUFDQSxHQUFHO0FBQ0wsRUFBRTsiLAogICJuYW1lcyI6IFsib3B0aW9ucyJdCn0K
