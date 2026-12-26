import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Caminhos relativos: funciona em gleiberfelipe.github.io/portfolio, na Vercel ou em domínio próprio.
export default defineConfig({ base: "./", plugins: [react()], define: { __BUILD__: JSON.stringify(Date.now().toString(36)) } });
