// Copia o site gerado para a pasta de demonstrações do portfólio.
import { cpSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const destino = fileURLToPath(new URL("../../public/demos/agencia", import.meta.url));
rmSync(destino, { recursive: true, force: true });
cpSync(fileURLToPath(new URL("./out", import.meta.url)), destino, { recursive: true });
