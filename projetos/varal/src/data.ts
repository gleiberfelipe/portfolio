const files = import.meta.glob<string>("./img/*.webp", { eager: true, query: "?url", import: "default" });
/** Fotos da loja ficam gravadas pelo nome; as enviadas pelo painel, como data URL. */
export const photo = (name: string) => (name.startsWith("data:") ? name : files[`./img/${name}.webp`]);
export const library = Object.keys(files).map((f) => f.slice(6, -5)).filter((f) => f !== "capa");

export type Collection = { id: string; title: string; description: string; image: string };
export type Product = {
  id: string;
  title: string;
  description: string;
  media: string[];
  category: string;
  collections: string[];
  tags: string[];
  sizes: string[];
  colors: string[];
  /** Em centavos. */
  price: number;
  expense: number;
  createdAt: number;
};
export type Customer = { id: string; name: string; email: string; city: string };
export type OrderLine = { product: string; title: string; image: string; price: number; color?: string; size?: string; quantity: number };
export type Order = {
  id: string;
  customer: string;
  lines: OrderLine[];
  shipping: number;
  total: number;
  payment: string;
  status: Status;
  createdAt: number;
};
export const statuses = ["Pago", "Enviado", "Entregue"] as const;
export type Status = (typeof statuses)[number];

export const collections: Collection[] = [
  { id: "vestidos", title: "Vestidos", description: "Do chemise ao midi, para usar com sandália ou tênis.", image: "col-vestidos" },
  { id: "linho", title: "Linho e algodão", description: "Tecidos leves que secam rápido e amassam com dignidade.", image: "col-alfaiataria" },
  { id: "meia-estacao", title: "Meia-estação", description: "Tricôs e jaquetas para o dia que começa frio e termina quente.", image: "col-frio" },
  { id: "acessorios", title: "Acessórios", description: "Bolsas, chapéus e óculos que resolvem o resto.", image: "col-acessorios" },
];

const PMG = ["P", "M", "G"];
const PPGG = ["PP", "P", "M", "G", "GG"];
type Seed = [id: string, title: string, category: string, collections: string, price: number, colors: string, sizes: string[], description: string, extra?: string];
const seeds: Seed[] = [
  ["camisa-linho-crua", "Camisa de linho sem gola", "Camisas", "linho", 21900, "Cru", PPGG, "Linho lavado, gola padre e quatro botões de madrepérola. Modelagem solta, com a barra curva para usar por fora."],
  ["vestido-chemise", "Vestido chemise", "Vestidos", "vestidos", 32900, "Terracota", PMG, "Chemise de viscose com faixa na cintura e bolsos na frente. O comprimento fica logo acima do joelho.", "vestido-chemise-costas"],
  ["bolsa-trama", "Bolsa trama", "Bolsas", "acessorios", 45900, "Caramelo", [], "Tiras largas de couro trançadas à mão e alça de corrente. Cabe um notebook de 13 polegadas."],
  ["bomber-terracota", "Jaqueta bomber", "Jaquetas", "meia-estacao", 38900, "Terracota,Marinho", PPGG, "Bomber leve com zíper dourado e punhos canelados. Dobra pequena e vai na mochila."],
  ["camisa-linho-azul", "Camisa de linho listrada", "Camisas", "linho", 23900, "Azul", PPGG, "Listras finas em linho com algodão, gola pequena e um bolso no peito."],
  ["sueter-canelado", "Suéter canelado", "Tricôs", "meia-estacao", 27900, "Gelo", PMG, "Tricô de canelado grosso, com mangas largas e gola alta. Bem macio e nada pinica."],
  ["vestido-oliva", "Vestido com babado", "Vestidos", "vestidos", 29900, "Oliva", PMG, "Decote em V, babado nos ombros e cordão trançado na cintura."],
  ["oculos-redondo", "Óculos redondo", "Óculos", "acessorios", 18900, "Dourado", [], "Armação de metal fina, lentes verdes com proteção UV400 e estojo rígido."],
  ["chapeu-palha", "Chapéu de palha", "Chapéus", "acessorios,linho", 14900, "Caramelo", ["Único"], "Palha trançada, aba dobrável e cordão de couro. Volta à forma depois da mala."],
  ["jaqueta-jeans", "Jaqueta jeans", "Jaquetas", "meia-estacao", 34900, "Índigo", PPGG, "Jeans encorpado com gola de veludo cotelê. Fica melhor a cada lavagem."],
  ["vestido-cru", "Vestido de linho curto", "Vestidos", "vestidos,linho", 27900, "Cru", PMG, "Linho com manga curta, corte reto e corda trançada para marcar a cintura."],
  ["camiseta-salvia", "Camiseta de algodão", "Camisetas", "linho", 8900, "Sálvia,Preto,Branco", PPGG, "Algodão penteado de fio 30, gola firme e costura reforçada nos ombros."],
  ["bolsa-verde", "Bolsa mini verde", "Bolsas", "acessorios", 31900, "Verde", [], "Mini bolsa com textura de croco, alça de mão e alça longa removível."],
  ["sueter-vinho", "Suéter de lã", "Tricôs", "meia-estacao", 31900, "Vinho", PMG, "Mistura de lã com alpaca, gola redonda e ponto fechado. Esquenta sem pesar."],
  ["vestido-brisa", "Vestido midi de alça", "Vestidos", "vestidos", 25900, "Verde-água", PMG, "Midi com alças finas, elástico nas costas e fenda discreta atrás."],
  ["moletom-branco", "Moletom liso", "Moletons", "meia-estacao", 19900, "Branco,Cinza", PPGG, "Moletom flanelado por dentro, sem estampa e sem capuz."],
  ["oculos-clubmaster", "Óculos meia armação", "Óculos", "acessorios", 21900, "Preto", [], "Armação superior em acetato e lentes em degradê com proteção UV400."],
  ["tunica", "Túnica ampla", "Vestidos", "vestidos,linho", 35900, "Rosado", ["Único"], "Túnica longa de linho com decote atrás e mangas largas. Tamanho único, veste do P ao GG."],
  ["jaqueta-couro", "Jaqueta de couro", "Jaquetas", "meia-estacao", 89900, "Preto", PMG, "Modelo motociclista em couro macio, com forro de algodão e zíperes de metal."],
  ["bolsa-vinho", "Bolsa vertical", "Bolsas", "acessorios", 28900, "Vinho", [], "Formato de porta-celular grande, fecho giratório dourado e alça longa."],
  ["sueter-nuvem", "Suéter nuvem", "Tricôs", "meia-estacao", 33900, "Creme", PMG, "Fio felpudo e bem leve, com mangas bufantes. Lavar à mão e secar deitado."],
  ["chapeu-panama", "Chapéu panamá", "Chapéus", "acessorios", 16900, "Natural", ["M", "G"], "Palha clara com fita preta e tira interna que absorve o suor."],
  ["parka-oliva", "Parka oliva", "Jaquetas", "meia-estacao", 42900, "Oliva", PPGG, "Quatro bolsos na frente, cordão na cintura e tecido que segura uma garoa."],
  ["bolsa-carteiro", "Bolsa carteiro", "Bolsas", "acessorios", 36900, "Lilás", [], "Dois fechos com ímã escondido, alça de mão e alça transversal."],
  ["corta-vento", "Jaqueta com forro", "Jaquetas", "meia-estacao", 36900, "Marinho", PPGG, "Por fora corta o vento; por dentro, forro de pelúcia na gola e no corpo."],
  ["scarpin", "Scarpin floral", "Calçados", "acessorios", 26900, "Azul", ["35", "36", "37", "38", "39"], "Bico fino, salto de 9 cm e tecido florido. A palmilha é acolchoada."],
  ["oculos-mel", "Óculos transparente", "Óculos", "acessorios", 17900, "Mel", [], "Armação transparente e lentes cor de mel com proteção UV400."],
];

const DAY = 86_400_000;
const firstNames = "Alice Bento Clara Davi Elisa Fábio Gabi Heitor Íris João Karina Lucas Marina Noah Olívia Pedro Rafaela Samuel Tainá Vítor".split(" ");
const lastNames = "Amaral Barros Castro Dias Esteves Ferraz Guedes Lopes Moura Nunes Prado Reis Sales Teles Vaz".split(" ");
const cities = ["Belo Horizonte", "São Paulo", "Recife", "Curitiba", "Salvador", "Santa Luzia", "Porto Alegre"];
const plain = (t: string) => t.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export type Shop = { collections: Collection[]; products: Product[]; customers: Customer[]; orders: Order[] };
export const VISITOR = "visitante";

/** Dados de exemplo: pessoas inventadas e doze meses de vendas, sempre os mesmos números. */
export function sample(now = Date.now()): Shop {
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const pick = <T,>(list: readonly T[]) => list[Math.floor(random() * list.length)];

  const products = seeds.map<Product>(([id, title, category, cols, price, colors, sizes, description, extra], i) => ({
    id, title, category, price, sizes, description,
    media: extra ? [id, extra] : [id],
    collections: cols.split(","),
    tags: [category.toLowerCase()],
    colors: colors.split(","),
    expense: Math.round((price * 0.42) / 100) * 100,
    createdAt: now - i * 3 * DAY,
  }));
  const customers = firstNames.map<Customer>((first, i) => {
    const last = lastNames[(i * 4) % lastNames.length];
    return { id: `cli-${i + 1}`, name: `${first} ${last}`, email: `${plain(first)}.${plain(last)}@exemplo.com`, city: cities[(i * 3) % cities.length] };
  });

  const orders: Order[] = [];
  const today = new Date(now);
  for (let back = 11; back >= 0; back--) {
    const start = new Date(today.getFullYear(), today.getMonth() - back, 1).getTime();
    const end = Math.min(new Date(today.getFullYear(), today.getMonth() - back + 1, 1).getTime(), now);
    const month = new Date(start).getMonth();
    // Mais movimento no fim do ano e em maio e junho.
    const count = Math.max(1, Math.round((5 + (11 - back) * 0.35 + ([4, 5, 10, 11].includes(month) ? 4 : 0) + random() * 2) * Math.min(1, (end - start) / (28 * DAY))));
    for (let n = 0; n < count; n++) {
      const createdAt = Math.round(start + ((n + random() * 0.8) / count) * (end - start));
      const lines = Array.from({ length: random() < 0.55 ? 1 : 2 }, () => pick(products)).filter((p, i, all) => all.indexOf(p) === i)
        .map<OrderLine>((p) => ({ product: p.id, title: p.title, image: p.media[0], price: p.price, color: p.colors[0], size: p.sizes.length ? pick(p.sizes) : undefined, quantity: random() < 0.85 ? 1 : 2 }));
      const subtotal = lines.reduce((t, l) => t + l.price * l.quantity, 0);
      const shipping = random() < 0.7 ? 0 : 2490;
      const age = (now - createdAt) / DAY;
      orders.push({ id: "", customer: pick(customers).id, lines, shipping, total: subtotal + shipping, payment: random() < 0.6 ? "Pix" : "Cartão", status: age > 9 ? "Entregue" : age > 2 ? "Enviado" : "Pago", createdAt });
    }
  }
  orders.sort((a, b) => a.createdAt - b.createdAt).forEach((o, i) => (o.id = String(1001 + i)));
  return { collections, products, customers, orders: orders.reverse() };
}
