# Portfólio de Gleiber Coelho

[![Capa do portfólio](https://raw.githubusercontent.com/gleiberfelipe/gleiberfelipe/main/img/capa.jpg)](https://gleiberfelipe.github.io/portfolio/)

**[Abrir o portfólio](https://gleiberfelipe.github.io/portfolio/)** · **[Ver o currículo](https://gleiberfelipe.github.io/portfolio/curriculo/)**

Site em React, TypeScript e Vite, em português e inglês.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera os projetos e a pasta dist
```

- **Textos e projetos:** `src/data.ts`. Para acrescentar um projeto, copie um item da lista e coloque a imagem em `public/img`.
- **Currículo:** os textos ficam em `curriculo/dados.mjs`. Rode `npm run curriculo` (usa o Chrome) para refazer as páginas, os PDFs e os arquivos do Word em `public/curriculo`.
- **Botão "Código":** use `repo` para um repositório próprio ou `folder` para uma pasta deste repositório.
- **Projetos com build:** `projetos/` guarda FSW Foods, FSW Donalds, Barber Shop, Comércio Gadgets, Mech-Service, CodeLeap, o clone da Netflix, a Pokédex, a Varal (loja e painel), o Solário, o Convite neon e a agência (Next.js). `npm run build:projetos` gera todos em `public/demos`, e o build do portfólio já faz isso sozinho.
- **Banco do Barber Shop:** as tabelas estão em `projetos/barber-shop/banco`, no Supabase. A chave em `src/banco.ts` é a pública. Para desenvolver sem usar o banco, rode com `VITE_BANCO_URL=""`.
- **Pedidos do Foods e do Donalds:** `servicos/pedidos` é uma função na Vercel que guarda os pedidos no Vercel Blob por 7 dias, sem nome nem CPF. O navegador mantém uma cópia e só envia quando algo muda. Para desenvolver sem usar o serviço, rode com `VITE_PEDIDOS_URL=""`.
- **Solário:** consulta o Open-Meteo direto do navegador, com 15 minutos de cache. Se a API falhar, mostra números de exemplo com um aviso.
- **Sites sem build:** Sound Garden, Dindin, Omma e os outros ficam direto em `public/demos`.
- **Outro endereço:** a agência supõe o site em `/portfolio`. Em domínio próprio, rode o build com `BASE=""`.
- **Publicação:** a cada push na `main`, o GitHub Actions publica no GitHub Pages. Antes, o repositório precisa ser público e ter **Settings > Pages > Source: GitHub Actions**.
