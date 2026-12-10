import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  base: "/portfolio_oldv2",
  plugins: [react()],
  server: {
    host: true,
  },
});
