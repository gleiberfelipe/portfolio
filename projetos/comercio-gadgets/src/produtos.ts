import type { Categoria, Produto } from "./store";

const arquivos = import.meta.glob<string>("./img/*.webp", { eager: true, import: "default", query: "?url" });
export const imagens = Object.fromEntries(
  Object.entries(arquivos).map(([caminho, url]) => [caminho.slice(6, -5), url]),
);

const p = (id: string, nome: string, categoria: Categoria, reais: number, cor: string, descricao: string): Produto => ({
  id,
  nome,
  categoria,
  preco: reais * 100,
  cor,
  descricao,
  imagem: id,
});

// Preços fictícios, no espírito da loja original.
export const catalogo: Produto[] = [
  p("switch", "Nintendo Switch", "Consoles", 1900, "verde", "Joga na TV ou na mão, com dois Joy-Con que se soltam para dividir a partida."),
  p("nintendo-3ds", "Nintendo 3DS XL", "Consoles", 600, "laranja", "Portátil de duas telas, com efeito 3D sem óculos e biblioteca enorme."),
  p("xbox-360", "Xbox 360 Pro", "Consoles", 450, "rosa", "O clássico branco, com um controle sem fio incluído."),
  p("super-nintendo", "Super Nintendo", "Consoles", 400, "vermelho", "Os 16 bits que marcaram os anos 90. Acompanha controle com fio."),
  p("game-boy", "Game Boy", "Consoles", 350, "amarelo", "Tela verde, quatro pilhas e diversão que não acaba."),
  p("psp", "PSP", "Consoles", 480, "azul", "Tela larga e gráficos de console no bolso."),
  p("imac", "iMac 27 polegadas", "PC", 9000, "rosa", "Computador completo dentro da tela, bom para foto e vídeo."),
  p("galaxy-book", "Galaxy Book2 360", "PC", 7500, "laranja", "Notebook leve, com tela sensível ao toque que gira por completo."),
  p("notebook-asus", "Notebook Asus", "PC", 2600, "azul", "Teclado confortável e tela grande para o trabalho de todo dia."),
  p("teclado", "Teclado mecânico", "PC", 320, "amarelo", "Compacto, com teclas mecânicas iluminadas."),
  p("smartwatch-iwo", "Smartwatch Iwo", "Gadgets", 500, "vermelho", "Batimentos, passos e notificações no pulso."),
  p("smartwatch-wmd", "Smartwatch Pro WMD", "Gadgets", 380, "amarelo", "Mostrador colorido e pulseira de silicone."),
  p("meta-quest", "Meta Quest", "Gadgets", 2800, "azul", "Realidade virtual sem fios e sem precisar de computador."),
  p("fone-roxo", "Fone Beats Solo", "Gadgets", 1200, "verde", "Sem fio, dobrável e confortável para o dia todo."),
  p("fone-sem-fio", "Fone sem fio", "Gadgets", 250, "laranja", "Pequeno, com estojo que recarrega."),
  p("caixa-de-som", "Caixa de som portátil", "Gadgets", 650, "rosa", "Som forte e resistente à água."),
  p("drone", "Drone com câmera", "Gadgets", 3900, "verde", "Dobrável e com imagem estabilizada."),
  p("bichinho-virtual", "Bichinho virtual", "Gadgets", 60, "vermelho", "Alimente, brinque e não esqueça dele na gaveta."),
];
