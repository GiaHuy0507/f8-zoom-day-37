import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";

export default defineConfig({
  devtools: {
    apply: "serve",
  },
  plugins: [react()],
  base: "/f8-zoom-day-37/",
});
