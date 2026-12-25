# Portfólio de Gleiber Coelho

Site em React, TypeScript e Vite, em português e inglês.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist
```

- **Textos e projetos:** `src/data.ts`. Para acrescentar um projeto, copie um item da lista e coloque a imagem em `public/img`.
- **Botão "Código":** só aparece para os repositórios listados em `PUBLIC_REPOS`, no mesmo arquivo.
- **Sites antigos:** `public/demos` guarda os sites estáticos que estavam na conta `gleibercoelho`.
- **Publicação:** a cada push na `main`, o GitHub Actions publica no GitHub Pages. Antes, o repositório precisa ser público e ter **Settings > Pages > Source: GitHub Actions**.
