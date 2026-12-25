import { Droplets, Eye, Hand, Scissors, Sparkles, SprayCan, type LucideIcon } from "lucide-react";

export type Barbearia = {
  id: string;
  nome: string;
  endereco: string;
  sobre: string;
  /** Cores da ilustração da fachada. */
  parede: string;
  toldo: string;
};

export type Servico = { id: string; nome: string; descricao: string; preco: number; icone: LucideIcon };

export const barbearias: Barbearia[] = [
  { id: "vintage", nome: "Barbearia Vintage", endereco: "Rua da Barbearia, 123", sobre: "Cadeiras antigas, toalha quente e corte sem pressa.", parede: "#5b3a3a", toldo: "#c8553d" },
  { id: "corte-estilo", nome: "Corte & Estilo", endereco: "Avenida dos Cortes, 456", sobre: "Degradê, risco e cortes modernos.", parede: "#27475a", toldo: "#e0a030" },
  { id: "barba-navalha", nome: "Barba & Navalha", endereco: "Praça da Barba, 789", sobre: "Especialista em barba feita na navalha.", parede: "#3d4a34", toldo: "#8bab5c" },
  { id: "machado-tesoura", nome: "Machado & Tesoura", endereco: "Estrada do Machado, 303", sobre: "Barbas longas, aparadas e hidratadas.", parede: "#6a4a2c", toldo: "#3f7d78" },
  { id: "estilo-urbano", nome: "Estilo Urbano", endereco: "Rua Urbana, 606", sobre: "Perto do metrô, bom para a hora do almoço.", parede: "#44405e", toldo: "#8162ff" },
  { id: "estilo-classico", nome: "Estilo Clássico", endereco: "Avenida Clássica, 707", sobre: "Corte na tesoura para todas as idades.", parede: "#2f4f4a", toldo: "#d9d2c0" },
];

export const servicos: Servico[] = [
  { id: "corte", nome: "Corte de cabelo", descricao: "Na máquina ou na tesoura, com lavagem.", preco: 60, icone: Scissors },
  { id: "barba", nome: "Barba", descricao: "Modelagem completa com toalha quente.", preco: 40, icone: SprayCan },
  { id: "pezinho", nome: "Pezinho", descricao: "Acabamento na nuca e nas laterais.", preco: 35, icone: Sparkles },
  { id: "sobrancelha", nome: "Sobrancelha", descricao: "Desenho e limpeza na pinça ou navalha.", preco: 20, icone: Eye },
  { id: "massagem", nome: "Massagem", descricao: "Ombros, pescoço e couro cabeludo.", preco: 50, icone: Hand },
  { id: "hidratacao", nome: "Hidratação", descricao: "Tratamento para cabelo e barba.", preco: 25, icone: Droplets },
];

export const barbeariaPorId = (id?: string) => barbearias.find((b) => b.id === id);
export const servicoPorId = (id?: string) => servicos.find((s) => s.id === id);
export const reais = (valor: number) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
