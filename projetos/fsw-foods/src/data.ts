const images = import.meta.glob<string>("./img/*.webp", { eager: true, import: "default" });
/** Foto do prato, do restaurante ou da categoria, pelo id. */
export const image = (id: string) => images[`./img/${id}.webp`];

/** Preços em centavos, para as somas saírem exatas. */
export type Product = {
  id: string;
  name: string;
  price: number;
  /** Desconto em porcentagem. */
  off: number;
  category: string;
  description: string;
  restaurant: string;
};
export type Restaurant = { id: string; name: string; rating: number; fee: number; minutes: number };

/** A foto da categoria é a de um dos pratos. */
export const categories = [
  { id: "pratos", name: "Pratos", photo: "frango-grelhado" },
  { id: "lanches", name: "Lanches", photo: "cais-classico" },
  { id: "pizzas", name: "Pizzas", photo: "margherita" },
  { id: "japonesa", name: "Japonesa", photo: "combinado" },
  { id: "porcoes", name: "Porções", photo: "fritas-ervas" },
  { id: "sobremesas", name: "Sobremesas", photo: "bolo-chocolate" },
  { id: "bebidas", name: "Bebidas", photo: "suco-laranja" },
];

export const restaurants: Restaurant[] = [
  { id: "verdejante", name: "Bistrô Verdejante", rating: 4.9, fee: 0, minutes: 35 },
  { id: "brasa", name: "Brasa da Vila", rating: 4.8, fee: 590, minutes: 45 },
  { id: "dona-massa", name: "Cantina Dona Massa", rating: 4.7, fee: 690, minutes: 40 },
  { id: "forno", name: "Forno da Praça", rating: 4.9, fee: 0, minutes: 50 },
  { id: "sushidojo", name: "Sushidojo", rating: 5.0, fee: 0, minutes: 40 },
  { id: "kaze", name: "Casa Kaze", rating: 4.6, fee: 490, minutes: 30 },
  { id: "cais", name: "Burger do Cais", rating: 4.8, fee: 390, minutes: 25 },
  { id: "doce-esquina", name: "Doce Esquina", rating: 4.9, fee: 450, minutes: 30 },
];

export const products: Product[] = [
  { id: "frango-grelhado", restaurant: "verdejante", category: "pratos", name: "Frango Grelhado", price: 3490, off: 20, description: "Peito de frango grelhado com legumes na manteiga e purê de ervas." },
  { id: "salada-colorida", restaurant: "verdejante", category: "pratos", name: "Salada Colorida", price: 2990, off: 0, description: "Abacate, grão-de-bico, tomate-cereja, repolho roxo e folhas, com molho de limão." },
  { id: "bowl-graos", restaurant: "verdejante", category: "pratos", name: "Bowl de Grãos", price: 3190, off: 10, description: "Quinoa, aspargos, tomate e castanhas tostadas." },
  { id: "peixe-ervas", restaurant: "verdejante", category: "pratos", name: "Peixe com Ervas", price: 5290, off: 15, description: "Filé de peixe branco dourado na frigideira sobre risoto de ervas." },
  { id: "panna-cotta", restaurant: "verdejante", category: "sobremesas", name: "Panna Cotta de Morango", price: 1890, off: 0, description: "Creme de baunilha com calda e morangos frescos, no potinho." },
  { id: "suco-verde", restaurant: "verdejante", category: "bebidas", name: "Suco Verde", price: 1290, off: 0, description: "Kiwi, couve, hortelã e maçã batidos na hora. 400 ml." },
  { id: "bife-fritas", restaurant: "brasa", category: "pratos", name: "Bife na Chapa com Fritas", price: 4990, off: 10, description: "Corte alto na chapa, com batata rústica e manteiga de ervas." },
  { id: "costela", restaurant: "brasa", category: "pratos", name: "Costela Barbecue", price: 7490, off: 25, description: "Costela suína assada por seis horas, molho barbecue da casa e fritas. Serve duas pessoas." },
  { id: "chuleta", restaurant: "brasa", category: "pratos", name: "Chuleta com Batatas", price: 4590, off: 0, description: "Chuleta suína grelhada com batatas douradas e brócolis." },
  { id: "fraldinha", restaurant: "brasa", category: "pratos", name: "Fraldinha na Brasa", price: 5890, off: 15, description: "Fatias de fraldinha ao ponto, com sal grosso." },
  { id: "suco-laranja", restaurant: "brasa", category: "bebidas", name: "Suco de Laranja", price: 1190, off: 0, description: "Só laranja, espremida na hora. 400 ml." },
  { id: "rustica", restaurant: "brasa", category: "porcoes", name: "Batata Rústica", price: 1890, off: 0, description: "Cortada à mão, com casca, dourada na fritadeira." },
  { id: "brownie-brasa", restaurant: "brasa", category: "sobremesas", name: "Brownie com Calda", price: 1490, off: 0, description: "Chocolate meio amargo com calda quente." },
  { id: "penne-sugo", restaurant: "dona-massa", category: "pratos", name: "Penne ao Sugo", price: 3290, off: 0, description: "Molho de tomate cozido lentamente, manjericão e parmesão." },
  { id: "penne-branco", restaurant: "dona-massa", category: "pratos", name: "Penne ao Molho Branco", price: 3590, off: 20, description: "Molho cremoso de queijo, tomate e salsinha." },
  { id: "margherita", restaurant: "dona-massa", category: "pizzas", name: "Pizza Margherita", price: 4990, off: 10, description: "Muçarela, molho de tomate e manjericão, com borda alta. Quatro fatias." },
  { id: "pepperoni", restaurant: "dona-massa", category: "pizzas", name: "Pizza de Pepperoni", price: 5690, off: 30, description: "Pepperoni em dobro e muçarela. Oito fatias." },
  { id: "salada-casa", restaurant: "dona-massa", category: "porcoes", name: "Salada da Casa", price: 1990, off: 0, description: "Folhas, cebola roxa e queijo ralado." },
  { id: "limonada", restaurant: "dona-massa", category: "bebidas", name: "Limonada com Hortelã", price: 1190, off: 0, description: "Limão-siciliano espremido na hora com hortelã. 400 ml." },
  { id: "doce-leite", restaurant: "dona-massa", category: "sobremesas", name: "Sorvete de Doce de Leite", price: 1590, off: 10, description: "Três bolas na taça." },
  { id: "portuguesa", restaurant: "forno", category: "pizzas", name: "Pizza Portuguesa", price: 5990, off: 20, description: "Presunto, azeitona, pimentão, milho e muçarela. Oito fatias." },
  { id: "frango-ervas", restaurant: "forno", category: "pizzas", name: "Pizza de Frango e Ervas", price: 5790, off: 0, description: "Frango desfiado, queijo e ervas frescas. Oito fatias." },
  { id: "espinafre", restaurant: "forno", category: "pizzas", name: "Pizza de Espinafre", price: 5490, off: 15, description: "Espinafre, muçarela de búfala e molho de tomate. Oito fatias." },
  { id: "caprese", restaurant: "forno", category: "pizzas", name: "Pizza Caprese", price: 5290, off: 0, description: "Tomate fresco, manjericão e muçarela em massa fina. Oito fatias." },
  { id: "suco-manga", restaurant: "forno", category: "bebidas", name: "Suco de Manga", price: 1290, off: 0, description: "Manga batida com gelo e um toque de limão. 400 ml." },
  { id: "fritas-dividir", restaurant: "forno", category: "porcoes", name: "Fritas para Dividir", price: 2190, off: 0, description: "Bandeja de batata palito, para três pessoas." },
  { id: "caramelo", restaurant: "forno", category: "sobremesas", name: "Sorvete com Caramelo", price: 1690, off: 0, description: "Sorvete de creme sobre bolo de chocolate, com calda de caramelo." },
  { id: "combinado", restaurant: "sushidojo", category: "japonesa", name: "Combinado Dojo", price: 8990, off: 20, description: "28 peças entre uramaki, niguiri e hossomaki." },
  { id: "uramaki", restaurant: "sushidojo", category: "japonesa", name: "Uramaki de Salmão", price: 3890, off: 10, description: "Oito peças com salmão por dentro e por fora, e cream cheese." },
  { id: "niguiri", restaurant: "sushidojo", category: "japonesa", name: "Niguiri Variado", price: 4290, off: 0, description: "Oito niguiris com os peixes do dia." },
  { id: "sashimi", restaurant: "sushidojo", category: "japonesa", name: "Sashimi do Chef", price: 6490, off: 15, description: "Fatias de salmão, atum e peixe branco com pepino." },
  { id: "barca", restaurant: "sushidojo", category: "japonesa", name: "Barca para Dividir", price: 12990, off: 25, description: "42 peças para três pessoas, com shoyu, gengibre e wasabi." },
  { id: "cha-dojo", restaurant: "sushidojo", category: "bebidas", name: "Chá Gelado da Casa", price: 1190, off: 0, description: "Chá-preto com limão, bem gelado. 400 ml." },
  { id: "agua", restaurant: "sushidojo", category: "bebidas", name: "Água Mineral", price: 490, off: 0, description: "Garrafa de 500 ml, sem gás." },
  { id: "casquinha", restaurant: "sushidojo", category: "sobremesas", name: "Casquinha de Morango", price: 890, off: 0, description: "Sorvete de morango na casquinha crocante." },
  { id: "lamen", restaurant: "kaze", category: "japonesa", name: "Lámen da Casa", price: 4190, off: 10, description: "Caldo de 12 horas, macarrão, ovo marinado, frango e cebolinha." },
  { id: "niguiri-salmao", restaurant: "kaze", category: "japonesa", name: "Dupla de Salmão", price: 2690, off: 0, description: "Dois niguiris grandes de salmão e três uramakis." },
  { id: "hossomaki", restaurant: "kaze", category: "japonesa", name: "Hossomaki", price: 2390, off: 0, description: "Oito enrolados finos de salmão com arroz temperado." },
  { id: "selecao", restaurant: "kaze", category: "japonesa", name: "Seleção Kaze", price: 5490, off: 20, description: "Doze niguiris de salmão, camarão, atum e omelete." },
  { id: "cha-limao", restaurant: "kaze", category: "bebidas", name: "Chá Gelado com Limão", price: 990, off: 0, description: "Chá-preto da casa, limão e bastante gelo. 400 ml." },
  { id: "frango-crocante", restaurant: "kaze", category: "porcoes", name: "Frango Crocante", price: 2690, off: 10, description: "Tiras de frango empanadas com maionese de alho." },
  { id: "cais-classico", restaurant: "cais", category: "lanches", name: "Cais Clássico", price: 2990, off: 10, description: "Carne de 150 g, queijo, tomate e alface no pão com gergelim." },
  { id: "cais-bacon", restaurant: "cais", category: "lanches", name: "Cais Bacon", price: 3490, off: 15, description: "Carne de 150 g, bacon, queijo, tomate e picles." },
  { id: "mel-mostarda", restaurant: "cais", category: "lanches", name: "Mel e Mostarda", price: 3390, off: 0, description: "Bacon defumado e molho de mostarda e mel no pão brioche." },
  { id: "dupla-mini", restaurant: "cais", category: "lanches", name: "Dupla de Míni Burgers", price: 3690, off: 20, description: "Dois míni burgers de carne com molho da casa." },
  { id: "fritas-ervas", restaurant: "cais", category: "porcoes", name: "Fritas com Ervas", price: 1790, off: 0, description: "Batata frita com salsinha e alho dourado." },
  { id: "vitamina-manga", restaurant: "cais", category: "bebidas", name: "Vitamina de Manga", price: 1490, off: 0, description: "Manga com leite e limão. 400 ml." },
  { id: "aneis", restaurant: "cais", category: "porcoes", name: "Anéis de Cebola", price: 1990, off: 0, description: "Cebola empanada em massa leve, bem dourada." },
  { id: "cola", restaurant: "cais", category: "bebidas", name: "Refrigerante de Cola", price: 790, off: 0, description: "Copo de 400 ml com gelo e limão." },
  { id: "shake", restaurant: "cais", category: "sobremesas", name: "Milk-shake de Chocolate", price: 1890, off: 0, description: "Sorvete de chocolate, calda e biscoito triturado." },
  { id: "bolo-chocolate", restaurant: "doce-esquina", category: "sobremesas", name: "Bolo de Chocolate", price: 1990, off: 10, description: "Fatia alta com recheio e cobertura de ganache." },
  { id: "brownie-sorvete", restaurant: "doce-esquina", category: "sobremesas", name: "Brownie com Sorvete", price: 2490, off: 20, description: "Brownie quente, duas bolas de sorvete de creme e calda." },
  { id: "crepe", restaurant: "doce-esquina", category: "sobremesas", name: "Crepe de Morango", price: 2290, off: 0, description: "Três crepes com chantili e morangos." },
  { id: "bolo-framboesa", restaurant: "doce-esquina", category: "sobremesas", name: "Bolo de Framboesa", price: 2190, off: 0, description: "Massa de baunilha, creme e framboesas frescas." },
  { id: "rosquinhas", restaurant: "doce-esquina", category: "sobremesas", name: "Trio de Rosquinhas", price: 1790, off: 15, description: "Chocolate, granulado colorido e açúcar." },
  { id: "kit-sucos", restaurant: "doce-esquina", category: "bebidas", name: "Kit de Sucos", price: 3990, off: 30, description: "Três sucos naturais de 300 ml: verde, frutas vermelhas e açaí." },
];

export const restaurantOf = (p: Product) => restaurants.find((r) => r.id === p.restaurant)!;
export const finalPrice = (p: Product) => Math.round((p.price * (100 - p.off)) / 100);
