export type StatusType = "ok" | "andamento" | "bloqueado" | "aguardando";

export interface Stage {
  status: StatusType;
  notes: string[];
}

export interface Project {
  id: string;
  name: string;
  segment: string;
  highlight?: string;
  aquisicao: Stage;
  conversao: Stage;
  retencao: Stage;
  size?: "wide";
}

export const projects: Project[] = [
  {
    id: "prime",
    name: "Prime Cofres",
    segment: "Segurança",
    highlight: "Gargalo no comercial",
    aquisicao: {
      status: "andamento",
      notes: ["Testando vídeo antigo c/ prova social", "Roteiros novos pendentes de gravação interna"],
    },
    conversao: {
      status: "bloqueado",
      notes: ["Atendimento comercial não funciona", "CRM e planilha precisam ser resolvidos primeiro"],
    },
    retencao: {
      status: "aguardando",
      notes: ["Depende da resolução do comercial"],
    },
  },
  {
    id: "arabe",
    name: "Sabor do Árabe",
    segment: "Food",
    highlight: "Migração de cardápio",
    aquisicao: {
      status: "andamento",
      notes: ["Roteiro de vídeo enviado ao cliente", "Aguardando gravação — 2 vídeos no segmento"],
    },
    conversao: {
      status: "andamento",
      notes: ["Revisão de cardápio em andamento", "Migrar 4Food → cardápio web"],
    },
    retencao: {
      status: "aguardando",
      notes: ["Campanha de recorrência pós-cardápio"],
    },
  },
  {
    id: "fornao",
    name: "Fornão",
    segment: "Food",
    highlight: "Mais avançado do portfólio",
    aquisicao: {
      status: "ok",
      notes: ["Novos vídeos gravados prontos p/ campanha", "Criativos estáticos ativos"],
    },
    conversao: {
      status: "andamento",
      notes: ["Migração para cardápio web em curso"],
    },
    retencao: {
      status: "ok",
      notes: ["Repidio integrado", "Fidelidade avançando pós-migração"],
    },
    size: "wide",
  },
  {
    id: "bella",
    name: "Belladonna",
    segment: "Food",
    highlight: "ROAS 30–35x",
    aquisicao: {
      status: "ok",
      notes: ["Meta batida", "ROAS 30–35x — novos vídeos em pauta"],
    },
    conversao: {
      status: "ok",
      notes: ["Cardápio funcionando bem"],
    },
    retencao: {
      status: "bloqueado",
      notes: ["Repidil não aprovado pelo cliente", "Alternativas: parceiros, outdoor, panfleto"],
    },
  },
  {
    id: "mansion",
    name: "Mansão Marion",
    segment: "Eventos",
    highlight: "IA calibrada diariamente",
    aquisicao: {
      status: "andamento",
      notes: ["Criativos segmentados em aprovação estética", "IA de pré-qualificação ativa"],
    },
    conversao: {
      status: "andamento",
      notes: ["Call agendada p/ alinhar CRM c/ comercial", "Vídeos de conversão pendentes"],
    },
    retencao: {
      status: "aguardando",
      notes: ["Iniciar após topo + conversão calibrados"],
    },
  },
  {
    id: "sushi",
    name: "Capitão Sushi",
    segment: "Food",
    highlight: "Filmmaker a contatar",
    aquisicao: {
      status: "andamento",
      notes: ["Roteiro enviado — contato c/ filmmaker difícil"],
    },
    conversao: {
      status: "ok",
      notes: ["Cardápio funciona bem", "Avançando bem na meta"],
    },
    retencao: {
      status: "andamento",
      notes: ["Repidil implementado", "Estratégia de campanha pendente"],
    },
  },
];
