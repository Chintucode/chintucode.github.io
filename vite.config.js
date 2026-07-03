import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base set to "./" so the build works on chintucode.github.io project pages too
export default defineConfig({
  plugins: [react()],
  base: "./",
});
