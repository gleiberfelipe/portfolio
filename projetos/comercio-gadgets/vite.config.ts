import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// O resultado vai para a pasta de demonstrações do portfólio.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "../../public/demos/comercio-gadgets", emptyOutDir: true },
});
