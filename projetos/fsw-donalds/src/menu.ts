const images = import.meta.glob<string>("./img/*.webp", { eager: true, import: "default" });
export const image = (name: string) => images[`./img/${name}.webp`];

/** Preços em centavos, para as somas saírem exatas. */
export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  /** Itens que podem ser retirados do pedido. */
  ingredients?: string[];
  /** Categorias que o combo já traz, para não sugerir de novo. */
  includes?: string[];
};
export type Category = { id: string; name: string; products: Product[] };

export const restaurant = { name: "FSW Burger", description: "Hambúrguer na brasa" };

export const menu: Category[] = [
  {
    id: "combos",
    name: "Combos",
    products: [
      { id: "combo-classico", name: "Combo Clássico", price: 3990, description: "Hambúrguer de 150 g com queijo, cebola roxa e tomate, acompanhado de batata palito e refrigerante.", ingredients: ["Queijo prato", "Alface", "Tomate", "Cebola roxa", "Maionese da casa"], includes: ["lanches", "porcoes", "bebidas"] },
      { id: "combo-frango", name: "Combo Frango Crocante", price: 3790, description: "Sobrecoxa empanada na hora, alface americana e molho de ervas. Vem com fritas e refrigerante.", ingredients: ["Alface americana", "Molho de ervas", "Queijo prato"], includes: ["lanches", "porcoes", "bebidas"] },
      { id: "combo-cheddar", name: "Combo Duplo Cheddar", price: 4390, description: "Duas carnes, cheddar derretido e molho da casa, com uma porção caprichada de fritas e refrigerante.", ingredients: ["Cheddar", "Alface", "Tomate", "Molho da casa"], includes: ["lanches", "porcoes", "bebidas"] },
      { id: "combo-trio", name: "Trio para Dividir", price: 7990, description: "Três hambúrgueres médios sobre uma cama de fritas, com ketchup e maionese à parte. Serve três pessoas.", ingredients: ["Queijo", "Cebola", "Alface", "Tomate"], includes: ["lanches", "porcoes"] },
    ],
  },
  {
    id: "lanches",
    name: "Lanches",
    products: [
      { id: "classico", name: "FSW Clássico", price: 2690, description: "O primeiro da casa: carne de 150 g, cheddar, picles, cebola e molho especial no pão brioche.", ingredients: ["Cheddar", "Picles", "Cebola", "Alface", "Tomate", "Molho especial"] },
      { id: "salada", name: "X-Salada", price: 2490, description: "Pão com gergelim, carne grelhada, queijo, tomate e bastante alface crespa.", ingredients: ["Queijo prato", "Alface crespa", "Tomate", "Maionese"] },
      { id: "duplo-cheddar", name: "Duplo Cheddar", price: 3190, description: "Duas carnes de 120 g, cheddar em dobro, bacon e tomate no pão com gergelim preto.", ingredients: ["Cheddar", "Bacon", "Tomate", "Alface", "Molho da casa"] },
      { id: "triplo-bacon", name: "Triplo Bacon", price: 3890, description: "Três carnes, cheddar, bacon crocante e geleia de pimenta. Para quem chegou com fome.", ingredients: ["Cheddar", "Bacon", "Geleia de pimenta", "Cebola roxa"] },
      { id: "mostarda", name: "Bacon e Mostarda", price: 2990, description: "Carne de 150 g, bacon defumado e molho cremoso de mostarda e mel escorrendo pelo pão.", ingredients: ["Bacon", "Molho de mostarda e mel", "Queijo prato"] },
      { id: "frango-molho", name: "Frango Desfiado", price: 2590, description: "Frango cozido lentamente, desfiado e misturado ao molho rosé, com cebolinha fresca.", ingredients: ["Molho rosé", "Cebolinha", "Repolho"] },
    ],
  },
  {
    id: "porcoes",
    name: "Porções",
    products: [
      { id: "fritas", name: "Fritas Grandes", price: 1690, description: "Batata palito sequinha e crocante, com sal na medida." },
      { id: "rusticas", name: "Batata Rústica", price: 1890, description: "Cortada à mão, com casca, assada e finalizada na fritadeira." },
      { id: "parmesao", name: "Fritas com Parmesão", price: 2190, description: "Fritas com parmesão ralado na hora e salsinha.", ingredients: ["Parmesão", "Salsinha"] },
      { id: "onion", name: "Anéis de Cebola", price: 1990, description: "Cebola empanada em massa leve, bem dourada." },
      { id: "tiras", name: "Tiras de Frango", price: 2490, description: "Oito tiras de peito de frango empanadas, com maionese de alho.", ingredients: ["Maionese de alho"] },
    ],
  },
  {
    id: "bebidas",
    name: "Bebidas",
    products: [
      { id: "cola", name: "Refrigerante de Cola", price: 790, description: "Copo de 400 ml com gelo e limão.", ingredients: ["Gelo", "Limão"] },
      { id: "limonada", name: "Limonada com Hortelã", price: 1190, description: "Limão-siciliano espremido na hora com folhas de hortelã.", ingredients: ["Gelo", "Hortelã", "Açúcar"] },
      { id: "laranja", name: "Suco de Laranja", price: 1190, description: "Laranja-pera, 400 ml, sem água e sem açúcar.", ingredients: ["Gelo"] },
      { id: "cha", name: "Chá Gelado", price: 990, description: "Chá-preto da casa com limão, servido bem gelado.", ingredients: ["Gelo", "Limão", "Açúcar"] },
      { id: "agua", name: "Água Mineral", price: 490, description: "Garrafa de 500 ml, sem gás." },
    ],
  },
  {
    id: "sobremesas",
    name: "Sobremesas",
    products: [
      { id: "shake-chocolate", name: "Milk-shake de Chocolate", price: 1890, description: "Sorvete de chocolate, calda e biscoito triturado por cima.", ingredients: ["Calda de chocolate", "Biscoito"] },
      { id: "shake-morango", name: "Milk-shake de Morango", price: 1890, description: "Sorvete de creme batido com morangos frescos." },
      { id: "sundae", name: "Sundae de Cookies", price: 1690, description: "Camadas de creme, calda quente e biscoito de chocolate.", ingredients: ["Calda quente", "Biscoito"] },
      { id: "casquinha", name: "Casquinha", price: 690, description: "Sorvete de morango na casquinha crocante." },
      { id: "sorvete", name: "Taça de Doce de Leite", price: 1290, description: "Três bolas de sorvete de doce de leite." },
      { id: "brownie", name: "Brownie", price: 1290, description: "Brownie de chocolate meio amargo com calda.", ingredients: ["Calda de chocolate"] },
    ],
  },
];

export const products = new Map(menu.flatMap((c) => c.products.map((p) => [p.id, p] as const)));
