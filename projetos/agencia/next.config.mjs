import path from "node:path";

// Site estático. BASE é a pasta onde o portfólio está publicado ("" para domínio próprio).
const base = process.env.BASE ?? "/portfolio";

export default {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NODE_ENV === "production" ? `${base}/demos/agencia` : "",
  images: { unoptimized: true },
  turbopack: { root: path.resolve(import.meta.dirname, "../..") },
};
