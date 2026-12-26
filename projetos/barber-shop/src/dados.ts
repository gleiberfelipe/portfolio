import { Droplets, Eye, Hand, Scissors, Sparkles, SprayCan, type LucideIcon } from "lucide-react";

const fotos = import.meta.glob<string>("./img/*.webp", { eager: true, import: "default" });
/** Foto da barbearia ou do serviço, pelo id. */
export const foto = (id: string) => fotos[`./img/${id}.webp`];

export type Barbearia = {
  id: string;
  nome: string;
  endereco: string;
  sobre: string;
  nota: number;
  avaliacoes: number;
  telefones: string[];
  servicos: string[];
};

export type Servico = { id: string; nome: string; descricao: string; preco: number; icone: LucideIcon };

export const barbearias: Barbearia[] = [
  {
    id: "vintage", nome: "Barbearia Vintage", endereco: "Rua da Barbearia, 123", nota: 5.0, avaliacoes: 499,
    sobre: "Cadeiras antigas, toalha quente e corte sem pressa. Aqui o café é por nossa conta e a conversa também.",
    telefones: ["(11) 5555-0100"],
    servicos: ["corte", "barba", "pezinho", "sobrancelha", "massagem", "hidratacao"],
  },
  {
    id: "corte-estilo", nome: "Corte & Estilo", endereco: "Avenida dos Cortes, 456", nota: 4.9, avaliacoes: 382,
    sobre: "Degradê, risco e cortes modernos, com barbeiros que gostam de um desafio. Traga a foto de referência.",
    telefones: ["(11) 5555-0101", "(11) 95555-0101"],
    servicos: ["corte", "pezinho", "sobrancelha", "hidratacao"],
  },
  {
    id: "barba-navalha", nome: "Barba & Navalha", endereco: "Praça da Barba, 789", nota: 4.9, avaliacoes: 271,
    sobre: "Especialista em barba feita na navalha, com espuma quente e balm no final.",
    telefones: ["(11) 5555-0102"],
    servicos: ["barba", "pezinho", "massagem", "hidratacao"],
  },
  {
    id: "machado-tesoura", nome: "Machado & Tesoura", endereco: "Estrada do Machado, 303", nota: 4.8, avaliacoes: 214,
    sobre: "Barbas longas, aparadas e hidratadas. Um balcão comprido e doze cadeiras para ninguém esperar muito.",
    telefones: ["(11) 5555-0103"],
    servicos: ["corte", "barba", "massagem", "hidratacao"],
  },
  {
    id: "estilo-classico", nome: "Estilo Clássico", endereco: "Avenida Clássica, 707", nota: 4.8, avaliacoes: 167,
    sobre: "Corte na tesoura para todas as idades, em cadeiras de couro dos anos 50.",
    telefones: ["(11) 5555-0104", "(11) 95555-0104"],
    servicos: ["corte", "barba", "pezinho", "sobrancelha"],
  },
  {
    id: "estilo-urbano", nome: "Estilo Urbano", endereco: "Rua Urbana, 606", nota: 4.7, avaliacoes: 543,
    sobre: "Perto do metrô e rápido, bom para a hora do almoço.",
    telefones: ["(11) 5555-0105"],
    servicos: ["corte", "barba", "pezinho", "sobrancelha"],
  },
  {
    id: "cavalheiros", nome: "Clube dos Cavalheiros", endereco: "Rua das Boinas, 88", nota: 4.7, avaliacoes: 431,
    sobre: "Atendimento à moda antiga, de camisa branca e boina. Corte e barba no mesmo horário.",
    telefones: ["(11) 5555-0106", "(11) 95555-0106"],
    servicos: ["corte", "barba", "pezinho", "massagem"],
  },
  {
    id: "navalha-de-ouro", nome: "Navalha de Ouro", endereco: "Travessa do Ouro, 15", nota: 4.7, avaliacoes: 398,
    sobre: "Cabelos crespos e cacheados são a especialidade da casa, do corte à finalização.",
    telefones: ["(11) 5555-0107"],
    servicos: ["corte", "pezinho", "sobrancelha", "hidratacao"],
  },
  {
    id: "central", nome: "Barbearia Central", endereco: "Largo Central, 200", nota: 4.6, avaliacoes: 356,
    sobre: "A mais movimentada do centro, com horários até as 21h.",
    telefones: ["(11) 5555-0108", "(11) 95555-0108"],
    servicos: ["corte", "barba", "pezinho", "hidratacao"],
  },
  {
    id: "salao-do-bairro", nome: "Salão do Bairro", endereco: "Rua das Flores, 41", nota: 4.6, avaliacoes: 128,
    sobre: "Um salão claro e tranquilo, para a família toda.",
    telefones: ["(11) 5555-0109"],
    servicos: ["corte", "sobrancelha", "massagem", "hidratacao"],
  },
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
