import type { ComponentType, SVGProps } from "react";
import {
  Activity,
  BarChart3,
  BrainCircuit,
  CalendarClock,
  CreditCard,
  Dumbbell,
  Layers3,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import type { UserRole } from "@/lib/constants";

export type DashboardSectionConfig = {
  title: string;
  description: string;
  stats: Array<{
    label: string;
    value: string;
    change?: string;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
  }>;
  chart: Array<{ name: string; value: number }>;
  showChart?: boolean;
  chartLabel?: string;
  chartTitle?: string;
  highlights: string[];
  table: {
    columns: string[];
    rows: string[][];
  };
};

export const overviewContent: Record<UserRole, DashboardSectionConfig> = {
  STUDENT: {
    title: "Dashboard do aluno",
    description: "Rotina inteligente de treino, evolução corporal, agenda e experiência gamificada.",
    stats: [
      { label: "Treinos concluídos", value: "22", change: "+12%", icon: Dumbbell },
      { label: "Calorias controladas", value: "16.4k", change: "+9%", icon: Activity },
      { label: "Streak ativo", value: "11 dias", change: "+3 dias", icon: Trophy },
      { label: "Check-ins no mês", value: "19", change: "+21%", icon: Sparkles },
    ],
    chart: [
      { name: "Sem 1", value: 68 },
      { name: "Sem 2", value: 72 },
      { name: "Sem 3", value: 74 },
      { name: "Sem 4", value: 79 },
      { name: "Sem 5", value: 84 },
    ],
    showChart: true,
    chartLabel: "Evolução de peso",
    chartTitle: "Progresso físico",
    highlights: [
      "Plano de 30 dias atualizado automaticamente com base em desempenho.",
      "Nutrição com meta calórica diária e sugestão de dieta assistida por IA.",
      "Desafios e ranking com pontuação por consistência e check-ins.",
    ],
    table: {
      columns: ["Próxima ação", "Prazo", "Status"],
      rows: [
        ["Treino A - inferiores", "Hoje 18:00", "Confirmado"],
        ["Atualizar medidas", "Amanhã", "Pendente"],
        ["Consulta com personal", "Sexta 09:00", "Agendado"],
      ],
    },
  },
  COACH: {
    title: "Dashboard do professor",
    description: "Operação focada em performance dos alunos, criação de treinos e monetização.",
    stats: [
      { label: "Alunos ativos", value: "84", change: "+8%", icon: Users },
      { label: "Treinos criados", value: "126", change: "+15%", icon: Dumbbell },
      { label: "Mensagens hoje", value: "48", change: "+11%", icon: MessageSquareText },
      { label: "Ganhos do mês", value: "R$ 18.900", change: "+6%", icon: CreditCard },
    ],
    chart: [
      { name: "Seg", value: 12 },
      { name: "Ter", value: 18 },
      { name: "Qua", value: 23 },
      { name: "Qui", value: 16 },
      { name: "Sex", value: 28 },
    ],
    showChart: true,
    chartLabel: "Frequência dos alunos",
    chartTitle: "Frequência semanal",
    highlights: [
      "Construtor de treino com blocos reutilizáveis e biblioteca de exercícios.",
      "Análise de progresso com curvas de adesão, carga e frequência.",
      "Chat em tempo real com histórico por aluno e alertas operacionais.",
    ],
    table: {
      columns: ["Aluno", "Objetivo", "Atenção"],
      rows: [
        ["Carlos Mendes", "Hipertrofia", "Baixa frequência"],
        ["Ana Ribeiro", "Emagrecimento", "Evolução excelente"],
        ["Bruno Silva", "Condicionamento", "Reavaliar treino"],
      ],
    },
  },
  ADMIN: {
    title: "Dashboard administrativo",
    description: "Controle financeiro, operação da unidade, planos, cupons e comunicação.",
    stats: [
      { label: "MRR da unidade", value: "R$ 128.400", change: "+18%", icon: CreditCard },
      { label: "Professores ativos", value: "18", change: "+2", icon: Users },
      { label: "Taxa de retenção", value: "94.8%", change: "+2.1%", icon: ShieldCheck },
      { label: "Campanhas ativas", value: "7", change: "+3", icon: Sparkles },
    ],
    chart: [
      { name: "Jan", value: 82 },
      { name: "Fev", value: 96 },
      { name: "Mar", value: 112 },
      { name: "Abr", value: 128 },
      { name: "Mai", value: 136 },
    ],
    showChart: true,
    chartLabel: "Receita e alunos ativos",
    chartTitle: "Evolução da unidade",
    highlights: [
      "Pagamentos com visão de inadimplência, retries e bloqueio automático.",
      "Centro de comunicação com anúncios, push operacional e campanhas.",
      "Relatórios executivos por receita, crescimento e engajamento da base.",
    ],
    table: {
      columns: ["Indicador", "Meta", "Status"],
      rows: [
        ["Conversão de leads", "12%", "11.4%"],
        ["MRR", "R$ 130k", "R$ 128.4k"],
        ["Churn mensal", "< 4%", "3.2%"],
      ],
    },
  },
  ULTRA_ADMIN: {
    title: "Dashboard global",
    description: "Visão consolidada da operação SaaS com academias, tenants, receita e governança.",
    stats: [
      { label: "Receita global", value: "R$ 412.800", change: "+18.4%", icon: CreditCard },
      { label: "Academias ativas", value: "48", change: "+6", icon: Layers3 },
      { label: "Usuários totais", value: "18.420", change: "+12%", icon: Users },
      { label: "Insights de IA", value: "1.280", change: "+32%", icon: BrainCircuit },
    ],
    chart: [
      { name: "Q1", value: 180 },
      { name: "Q2", value: 228 },
      { name: "Q3", value: 296 },
      { name: "Q4", value: 412 },
    ],
    showChart: true,
    chartLabel: "Receita total e crescimento",
    chartTitle: "Panorama global",
    highlights: [
      "Governança de tenants com white-label, domínios, status e billing.",
      "Analytics da plataforma com crescimento, adesão, receita e uso por feature.",
      "Auditoria centralizada, webhooks, eventos críticos e observabilidade completa.",
    ],
    table: {
      columns: ["Tenant", "Plano", "Status"],
      rows: [
        ["FitPrime Downtown", "Premium", "Ativo"],
        ["Prime Health Club", "Basic", "Trial"],
        ["Athletica Center", "Premium", "Past due"],
      ],
    },
  },
};

export const roleSectionContent: Record<UserRole, Record<string, DashboardSectionConfig>> = {
  STUDENT: {
    workouts: {
      title: "Meus Treinos",
      description: "Biblioteca personalizada, progressão por ciclo e aderência do plano.",
      stats: [
        { label: "Treinos ativos", value: "4", icon: Dumbbell },
        { label: "Carga total", value: "6.240 kg", icon: Activity },
        { label: "Tempo médio", value: "54 min", icon: Sparkles },
        { label: "Execução", value: "91%", icon: Trophy },
      ],
      chart: [
        { name: "A", value: 76 },
        { name: "B", value: 81 },
        { name: "C", value: 78 },
        { name: "D", value: 88 },
      ],
      showChart: false,
      highlights: [
        "Treino do dia com foco, carga sugerida e observações do professor.",
        "Histórico semanal para monitorar consistência e overtraining.",
        "Sugestão de treino via IA baseada em meta e recuperação.",
      ],
      table: {
        columns: ["Treino", "Objetivo", "Status"],
        rows: [
          ["Treino A", "Peito e tríceps", "Hoje"],
          ["Treino B", "Costas e bíceps", "Amanhã"],
          ["Treino C", "Pernas", "Concluído"],
        ],
      },
    },
    nutrition: {
      title: "Alimentação",
      description: "Acompanhamento calórico, refeições e recomendações inteligentes.",
      stats: [
        { label: "Meta diária", value: "2.200 kcal", icon: Activity },
        { label: "Consumido hoje", value: "1.740 kcal", icon: Sparkles },
        { label: "Proteínas", value: "146 g", icon: Trophy },
        { label: "Plano IA", value: "Ativo", icon: BrainCircuit },
      ],
      chart: [],
      showChart: false,
      highlights: [
        "Plano alimentar com blocos por refeição e substituições sugeridas.",
        "Sugestões de dieta por objetivo com validação de calorias e macros.",
        "Integração com rotina de treino e calendário.",
      ],
      table: {
        columns: ["Refeição", "Horário", "Observação"],
        rows: [
          ["Café da manhã", "07:30", "Alta proteína"],
          ["Almoço", "12:30", "Carbo moderado"],
          ["Jantar", "20:00", "Baixo índice glicêmico"],
        ],
      },
    },
    progress: {
      title: "Evolução Física",
      description: "Métricas corporais, consistência e curva de desempenho.",
      stats: [
        { label: "Peso atual", value: "78.4 kg", icon: Activity },
        { label: "Gordura corporal", value: "14.2%", icon: Sparkles },
        { label: "Massa magra", value: "41.8 kg", icon: Dumbbell },
        { label: "Meta", value: "10% BF", icon: Trophy },
      ],
      chart: [
        { name: "Jan", value: 84 },
        { name: "Fev", value: 82 },
        { name: "Mar", value: 80 },
        { name: "Abr", value: 78.4 },
      ],
      showChart: true,
      chartLabel: "Comparativos físicos",
      chartTitle: "Evolução corporal",
      highlights: [
        "Histórico com medições, fotos e observações do profissional.",
        "Visualização moderna para peso, gordura e massa magra.",
        "Tendência automática para sugerir ajustes de treino e dieta.",
      ],
      table: {
        columns: ["Métrica", "Último valor", "Tendência"],
        rows: [
          ["Peso", "78.4 kg", "Descendo"],
          ["BF", "14.2%", "Descendo"],
          ["Massa magra", "41.8 kg", "Subindo"],
        ],
      },
    },
    schedule: {
      title: "Agenda",
      description: "Compromissos, aulas, sessões com professor e lembretes.",
      stats: [
        { label: "Compromissos", value: "8", icon: Users },
        { label: "Aulas marcadas", value: "3", icon: Sparkles },
        { label: "Sessões PT", value: "2", icon: Dumbbell },
        { label: "Adesão", value: "96%", icon: Trophy },
      ],
      chart: [
        { name: "Seg", value: 1 },
        { name: "Ter", value: 2 },
        { name: "Qua", value: 1 },
        { name: "Qui", value: 3 },
      ],
      showChart: false,
      highlights: [
        "Agenda integrada com treinos, avaliações e consultas.",
        "Alertas em tempo real para mudanças ou confirmações.",
        "Visão semanal com encaixes e janelas disponíveis.",
      ],
      table: {
        columns: ["Evento", "Data", "Tipo"],
        rows: [
          ["Treino guiado", "Hoje 18:00", "Treino"],
          ["Avaliação física", "Sex 09:00", "Avaliação"],
          ["Consulta nutricional", "Seg 14:00", "Nutrição"],
        ],
      },
    },
    challenges: {
      title: "Desafios",
      description: "Engajamento gamificado por metas, streak e check-ins.",
      stats: [
        { label: "Desafios ativos", value: "3", icon: Trophy },
        { label: "Pontuação", value: "1.820", icon: Sparkles },
        { label: "Posição atual", value: "#4", icon: BarChart3 },
        { label: "Recompensas", value: "2", icon: ShieldCheck },
      ],
      chart: [
        { name: "Sem 1", value: 220 },
        { name: "Sem 2", value: 380 },
        { name: "Sem 3", value: 540 },
        { name: "Sem 4", value: 680 },
      ],
      showChart: false,
      highlights: [
        "Missões por check-in, evolução e frequência semanal.",
        "Sistema de ranking com badges e premiações da unidade.",
        "Mecânica pronta para campanhas sazonais da academia.",
      ],
      table: {
        columns: ["Desafio", "Meta", "Andamento"],
        rows: [
          ["30 dias em movimento", "20 check-ins", "16/20"],
          ["Projeto verão", "12 treinos", "9/12"],
          ["Consistência", "7 dias", "5/7"],
        ],
      },
    },
    ranking: {
      title: "Ranking",
      description: "Posicionamento competitivo entre alunos e turmas.",
      stats: [
        { label: "Sua posição", value: "#4", icon: Trophy },
        { label: "Score mensal", value: "1.820", icon: BarChart3 },
        { label: "Top score", value: "2.240", icon: Sparkles },
        { label: "Grupo", value: "Hipertrofia", icon: Users },
      ],
      chart: [
        { name: "1", value: 2240 },
        { name: "2", value: 2130 },
        { name: "3", value: 2010 },
        { name: "4", value: 1820 },
      ],
      showChart: false,
      highlights: [
        "Ranking por academia, turma ou desafio específico.",
        "Pontuação combinando treinos, check-ins e metas.",
        "Camada gamificada pronta para retenção.",
      ],
      table: {
        columns: ["Aluno", "Pontos", "Posição"],
        rows: [
          ["Marcos Lima", "2.240", "1"],
          ["Ana Beatriz", "2.130", "2"],
          ["João Pedro", "2.010", "3"],
        ],
      },
    },
    payments: {
      title: "Pagamentos",
      description: "Assinatura ativa, histórico financeiro e upgrades de plano.",
      stats: [
        { label: "Plano atual", value: "Premium", icon: CreditCard },
        { label: "Próxima cobrança", value: "05/05", icon: Sparkles },
        { label: "Mensalidade", value: "R$ 169", icon: ShieldCheck },
        { label: "Status", value: "Ativo", icon: Trophy },
      ],
      chart: [
        { name: "Jan", value: 169 },
        { name: "Fev", value: 169 },
        { name: "Mar", value: 169 },
        { name: "Abr", value: 169 },
      ],
      showChart: false,
      highlights: [
        "Checkout pronto para Stripe e extensível para Mercado Pago.",
        "Bloqueio automático em caso de inadimplência.",
        "Visualização simples para upgrade, downgrade e cupons.",
      ],
      table: {
        columns: ["Fatura", "Valor", "Status"],
        rows: [
          ["Abr/2026", "R$ 169", "Pago"],
          ["Mar/2026", "R$ 169", "Pago"],
          ["Fev/2026", "R$ 169", "Pago"],
        ],
      },
    },
    "hire-coach": {
      title: "Contratar Professor",
      description: "Marketplace interno de professores e serviços especializados.",
      stats: [
        { label: "Professores disponíveis", value: "12", icon: Users },
        { label: "Sessão avulsa", value: "R$ 89", icon: CreditCard },
        { label: "Planos PT", value: "4", icon: Sparkles },
        { label: "Satisfação", value: "4.9/5", icon: Trophy },
      ],
      chart: [
        { name: "Basic", value: 89 },
        { name: "Plus", value: 149 },
        { name: "Pro", value: 249 },
      ],
      showChart: false,
      highlights: [
        "Vitrine de especialistas por modalidade e objetivo.",
        "Fluxo de contratação com agenda e pagamento integrado.",
        "Avaliação do professor e acompanhamento de resultados.",
      ],
      table: {
        columns: ["Professor", "Especialidade", "Preço"],
        rows: [
          ["Aline Costa", "Hipertrofia", "R$ 149"],
          ["Rafael Santos", "Emagrecimento", "R$ 129"],
          ["Patrícia Gomes", "Mobilidade", "R$ 119"],
        ],
      },
    },
    profile: {
      title: "Perfil",
      description: "Dados pessoais, preferências e configurações da jornada fitness.",
      stats: [
        { label: "Plano", value: "Premium", icon: CreditCard },
        { label: "Objetivo", value: "Cutting", icon: Trophy },
        { label: "Nível", value: "Intermediário", icon: Dumbbell },
        { label: "Perfil completo", value: "92%", icon: ShieldCheck },
      ],
      chart: [
        { name: "Cadastro", value: 92 },
        { name: "Objetivos", value: 100 },
        { name: "Saúde", value: 80 },
      ],
      showChart: false,
      highlights: [
        "Preferências de treino e nutrição salvas por usuário.",
        "Ajustes de privacidade, notificações e dados físicos.",
        "Base para white-label e personalização do aluno.",
      ],
      table: {
        columns: ["Campo", "Valor", "Atualizado"],
        rows: [
          ["Meta principal", "Definição", "Hoje"],
          ["Treino preferido", "Hipertrofia", "Ontem"],
          ["Restrições", "Sem lactose", "2 dias"],
        ],
      },
    },
  },
  COACH: {
    students: {
      title: "Meus Alunos",
      description: "Gestão da carteira, priorização e status de acompanhamento.",
      stats: [
        { label: "Ativos", value: "84", icon: Users },
        { label: "Em risco", value: "9", icon: ShieldCheck },
        { label: "Novos", value: "6", icon: Sparkles },
        { label: "Check-ins médios", value: "4.2", icon: Activity },
      ],
      chart: [
        { name: "A", value: 20 },
        { name: "B", value: 31 },
        { name: "C", value: 18 },
        { name: "D", value: 15 },
      ],
      showChart: false,
      highlights: [
        "Segmentação por objetivo, frequência e risco de churn.",
        "Fila operacional para revisões, mensagens e avaliações pendentes.",
        "Pronto para CRM interno de relacionamento com alunos.",
      ],
      table: {
        columns: ["Aluno", "Meta", "Status"],
        rows: [
          ["Carlos Mendes", "Hipertrofia", "Ativo"],
          ["Ana Ribeiro", "Emagrecimento", "Excelente"],
          ["Bruno Silva", "Condicionamento", "Atenção"],
        ],
      },
    },
    workouts: {
      title: "Criar Treino",
      description: "Montagem modular com biblioteca, progressão e estrutura para drag-and-drop.",
      stats: [
        { label: "Templates", value: "32", icon: Layers3 },
        { label: "Exercícios", value: "218", icon: Dumbbell },
        { label: "Treinos ativos", value: "126", icon: Activity },
        { label: "Aderência", value: "89%", icon: Trophy },
      ],
      chart: [
        { name: "Push", value: 24 },
        { name: "Pull", value: 22 },
        { name: "Legs", value: 18 },
        { name: "Core", value: 11 },
      ],
      showChart: false,
      highlights: [
        "Estrutura pronta para drag-and-drop com ordens e blocos.",
        "Campos para vídeo, carga, observação e meta de execução.",
        "Sugestão de treino com IA baseada no perfil do aluno.",
      ],
      table: {
        columns: ["Template", "Objetivo", "Uso"],
        rows: [
          ["Hipertrofia 4x", "Massa", "24 alunos"],
          ["Cutting 5x", "Definição", "19 alunos"],
          ["Iniciante", "Adaptação", "31 alunos"],
        ],
      },
    },
    exercises: {
      title: "Biblioteca de Exercícios",
      description: "Acervo multimídia com filtros por categoria, equipamento e objetivo.",
      stats: [
        { label: "Exercícios", value: "218", icon: Dumbbell },
        { label: "Vídeos", value: "96", icon: Sparkles },
        { label: "Categorias", value: "18", icon: Layers3 },
        { label: "Favoritos", value: "24", icon: Trophy },
      ],
      chart: [
        { name: "Peito", value: 28 },
        { name: "Costas", value: 30 },
        { name: "Pernas", value: 44 },
        { name: "Core", value: 18 },
      ],
      showChart: false,
      highlights: [
        "Upload de vídeo e instruções detalhadas por exercício.",
        "Busca rápida para montagem de treinos em escala.",
        "Compatível com personalização por tenant.",
      ],
      table: {
        columns: ["Exercício", "Categoria", "Mídia"],
        rows: [
          ["Agachamento livre", "Pernas", "Vídeo"],
          ["Supino reto", "Peito", "Vídeo"],
          ["Remada curvada", "Costas", "Imagem"],
        ],
      },
    },
    analytics: {
      title: "Análise de Alunos",
      description: "Indicadores de performance, frequência e resposta ao plano.",
      stats: [
        { label: "Melhor evolução", value: "18 alunos", icon: Trophy },
        { label: "Risco de evasão", value: "9", icon: ShieldCheck },
        { label: "Meta batida", value: "62%", icon: BarChart3 },
        { label: "Check-ins", value: "312", icon: Activity },
      ],
      chart: [
        { name: "Jan", value: 48 },
        { name: "Fev", value: 56 },
        { name: "Mar", value: 64 },
        { name: "Abr", value: 72 },
      ],
      showChart: true,
      chartLabel: "Evolução média",
      chartTitle: "Leitura de desempenho",
      highlights: [
        "Curva de evolução por aluno com insights automatizados.",
        "Priorização operacional para intervenção rápida.",
        "Dados alimentam recomendações e revisão de treinos.",
      ],
      table: {
        columns: ["Aluno", "Adesão", "Evolução"],
        rows: [
          ["Luana Costa", "96%", "Excelente"],
          ["Pedro Lima", "74%", "Moderada"],
          ["Fernanda Reis", "58%", "Atenção"],
        ],
      },
    },
    chat: {
      title: "Chat",
      description: "Mensageria em tempo real entre professor, alunos e operação.",
      stats: [
        { label: "Conversas ativas", value: "17", icon: MessageSquareText },
        { label: "Mensagens hoje", value: "48", icon: Sparkles },
        { label: "Tempo médio", value: "2 min", icon: ShieldCheck },
        { label: "Automations", value: "6", icon: BrainCircuit },
      ],
      chart: [
        { name: "08h", value: 6 },
        { name: "10h", value: 12 },
        { name: "12h", value: 8 },
        { name: "18h", value: 22 },
      ],
      showChart: false,
      highlights: [
        "Infraestrutura preparada com Pusher/Ably.",
        "Notificações em tempo real para novos eventos.",
        "Mensagens assistidas por templates e IA.",
      ],
      table: {
        columns: ["Canal", "Mensagens", "Status"],
        rows: [
          ["Carlos Mendes", "12", "Online"],
          ["Grupo Morning", "38", "Ativo"],
          ["Admin unidade", "4", "Online"],
        ],
      },
    },
    earnings: {
      title: "Ganhos",
      description: "Receita, comissões, contratação de serviços e repasses.",
      stats: [
        { label: "Mês atual", value: "R$ 18.900", icon: CreditCard },
        { label: "Sessões PT", value: "26", icon: Trophy },
        { label: "Ticket médio", value: "R$ 726", icon: Sparkles },
        { label: "Repasse pendente", value: "R$ 2.420", icon: ShieldCheck },
      ],
      chart: [
        { name: "Jan", value: 11 },
        { name: "Fev", value: 14 },
        { name: "Mar", value: 17 },
        { name: "Abr", value: 19 },
      ],
      showChart: false,
      highlights: [
        "Módulo pronto para monetização de serviços e repasses.",
        "Conciliação com pagamentos e contratação de personal.",
        "Visão clara para performance comercial do professor.",
      ],
      table: {
        columns: ["Origem", "Valor", "Status"],
        rows: [
          ["Personal mensal", "R$ 8.400", "Recebido"],
          ["Sessões avulsas", "R$ 6.200", "Recebido"],
          ["Comissão upgrade", "R$ 4.300", "Pendente"],
        ],
      },
    },
    profile: {
      title: "Perfil",
      description: "Especialidades, bio, agenda e posicionamento comercial do professor.",
      stats: [
        { label: "Especialidades", value: "4", icon: Sparkles },
        { label: "Avaliação", value: "4.9", icon: Trophy },
        { label: "Agenda ocupada", value: "81%", icon: CalendarClock },
        { label: "Perfil completo", value: "95%", icon: ShieldCheck },
      ],
      chart: [
        { name: "Perfil", value: 95 },
        { name: "Agenda", value: 81 },
        { name: "Social proof", value: 88 },
      ],
      showChart: false,
      highlights: [
        "Página comercial interna para contratação por alunos.",
        "Preferências de agenda, atendimento e modalidades.",
        "Base pronta para reputação e reviews.",
      ],
      table: {
        columns: ["Campo", "Valor", "Status"],
        rows: [
          ["Especialidade líder", "Hipertrofia", "Ativo"],
          ["Modalidade", "Online e presencial", "Ativo"],
          ["Horário pico", "18h-21h", "Ativo"],
        ],
      },
    },
  },
  ADMIN: {
    students: {
      title: "Alunos",
      description: "Base de clientes, status da assinatura e comportamento operacional.",
      stats: [
        { label: "Ativos", value: "3.420", icon: Users },
        { label: "Novos no mês", value: "184", icon: Sparkles },
        { label: "Inadimplentes", value: "48", icon: ShieldCheck },
        { label: "Check-ins", value: "812", icon: Activity },
      ],
      chart: [
        { name: "Jan", value: 2900 },
        { name: "Fev", value: 3050 },
        { name: "Mar", value: 3290 },
        { name: "Abr", value: 3420 },
      ],
      showChart: false,
      highlights: [
        "Painel com status financeiro, frequência e saúde do aluno.",
        "Filtros por plano, churn risk e origem de aquisição.",
        "Integração pronta com CRM e automações de cobrança.",
      ],
      table: {
        columns: ["Aluno", "Plano", "Status"],
        rows: [
          ["Lucas Martins", "Premium", "Ativo"],
          ["Bianca Rosa", "Basic", "Trial"],
          ["Felipe Nunes", "Premium", "Past due"],
        ],
      },
    },
    coaches: {
      title: "Professores",
      description: "Gestão de equipe, desempenho, agenda e ganhos.",
      stats: [
        { label: "Ativos", value: "18", icon: Users },
        { label: "Avaliação média", value: "4.8", icon: Trophy },
        { label: "Sessões hoje", value: "42", icon: Activity },
        { label: "Receita gerada", value: "R$ 54.200", icon: CreditCard },
      ],
      chart: [
        { name: "P1", value: 11 },
        { name: "P2", value: 14 },
        { name: "P3", value: 9 },
        { name: "P4", value: 17 },
      ],
      showChart: false,
      highlights: [
        "Monitoramento de produtividade e satisfação.",
        "Distribuição de carteira, metas e ganhos por professor.",
        "Fluxo de contratação interna e repasses.",
      ],
      table: {
        columns: ["Professor", "Especialidade", "Status"],
        rows: [
          ["Aline Costa", "Hipertrofia", "Ativo"],
          ["Marcos Freitas", "Performance", "Ativo"],
          ["Patrícia Gomes", "Mobilidade", "Férias"],
        ],
      },
    },
    plans: {
      title: "Planos",
      description: "Configuração comercial de planos, tiers e benefícios.",
      stats: [
        { label: "Planos ativos", value: "2", icon: Layers3 },
        { label: "Conversão", value: "12.8%", icon: BarChart3 },
        { label: "Upgrade rate", value: "18%", icon: Sparkles },
        { label: "ARPU", value: "R$ 148", icon: CreditCard },
      ],
      chart: [
        { name: "Basic", value: 1120 },
        { name: "Premium", value: 2300 },
      ],
      showChart: false,
      highlights: [
        "Pricing simples com estrutura pronta para testes comerciais.",
        "Suporte a cupons, trial, upgrade e downgrade.",
        "Conectado à camada de assinaturas e webhooks.",
      ],
      table: {
        columns: ["Plano", "Preço", "Ativos"],
        rows: [
          ["Basic", "R$ 99", "1.120"],
          ["Premium", "R$ 169", "2.300"],
          ["Corporate", "Sob consulta", "12"],
        ],
      },
    },
    payments: {
      title: "Pagamentos",
      description: "Cobranças, falhas, retries e visão de caixa da unidade.",
      stats: [
        { label: "Receita mês", value: "R$ 128.400", icon: CreditCard },
        { label: "Falhas", value: "16", icon: ShieldCheck },
        { label: "Recuperadas", value: "11", icon: Trophy },
        { label: "MRR", value: "R$ 128.400", icon: Sparkles },
      ],
      chart: [
        { name: "Sem 1", value: 28 },
        { name: "Sem 2", value: 32 },
        { name: "Sem 3", value: 34 },
        { name: "Sem 4", value: 35 },
      ],
      showChart: false,
      highlights: [
        "Provider abstraction com Stripe e futura extensão a Mercado Pago.",
        "Bloqueio automático por status de assinatura.",
        "Webhooks preparados para sincronização financeira.",
      ],
      table: {
        columns: ["Cobrança", "Valor", "Status"],
        rows: [
          ["sub_001", "R$ 169", "Paid"],
          ["sub_002", "R$ 99", "Failed"],
          ["sub_003", "R$ 169", "Paid"],
        ],
      },
    },
    reports: {
      title: "Relatórios",
      description: "Leitura executiva de crescimento, retenção e eficiência operacional.",
      stats: [
        { label: "Receita", value: "R$ 128.400", icon: CreditCard },
        { label: "Crescimento", value: "18%", icon: BarChart3 },
        { label: "Retenção", value: "94.8%", icon: ShieldCheck },
        { label: "NPS", value: "74", icon: Trophy },
      ],
      chart: [
        { name: "Jan", value: 80 },
        { name: "Fev", value: 98 },
        { name: "Mar", value: 118 },
        { name: "Abr", value: 128 },
      ],
      showChart: true,
      chartLabel: "Crescimento e engajamento",
      chartTitle: "Relatórios executivos",
      highlights: [
        "Relatórios modernos para operação e direção da academia.",
        "Exportações prontas para financeiro e comercial.",
        "Dados alimentam o dashboard global.",
      ],
      table: {
        columns: ["Relatório", "Período", "Status"],
        rows: [
          ["Financeiro", "Abril", "Gerado"],
          ["Churn", "Abril", "Gerado"],
          ["Aquisição", "Q2", "Em andamento"],
        ],
      },
    },
    coupons: {
      title: "Cupons",
      description: "Gestão de campanhas promocionais e incentivos de aquisição.",
      stats: [
        { label: "Cupons ativos", value: "12", icon: Sparkles },
        { label: "Conversão", value: "9.2%", icon: Trophy },
        { label: "Desconto médio", value: "18%", icon: CreditCard },
        { label: "Receita influenciada", value: "R$ 21.900", icon: BarChart3 },
      ],
      chart: [
        { name: "WELCOME", value: 18 },
        { name: "SUMMER", value: 11 },
        { name: "RETENTION", value: 7 },
      ],
      showChart: false,
      highlights: [
        "Cupons por plano, campanha e data de expiração.",
        "Controle simples para growth e retenção.",
        "Base para automações de remarketing.",
      ],
      table: {
        columns: ["Cupom", "Desconto", "Uso"],
        rows: [
          ["WELCOME10", "10%", "84"],
          ["SUMMER20", "20%", "44"],
          ["RETAIN15", "15%", "18"],
        ],
      },
    },
    communication: {
      title: "Comunicação",
      description: "Central de mensagens, comunicados e ações promocionais.",
      stats: [
        { label: "Campanhas", value: "7", icon: Sparkles },
        { label: "Abertura", value: "42%", icon: BarChart3 },
        { label: "Push ativos", value: "12", icon: MessageSquareText },
        { label: "Alcance", value: "3.1k", icon: Users },
      ],
      chart: [
        { name: "Email", value: 42 },
        { name: "Push", value: 58 },
        { name: "Interno", value: 71 },
      ],
      showChart: false,
      highlights: [
        "Anúncios internos para alunos e professores.",
        "Estrutura para templates e mensagens segmentadas.",
        "Integração futura com canais externos.",
      ],
      table: {
        columns: ["Campanha", "Canal", "Resultado"],
        rows: [
          ["Projeto Verão", "Push", "Bom"],
          ["Cobrança amigável", "Email", "Ótimo"],
          ["Novo professor", "Interno", "Bom"],
        ],
      },
    },
    settings: {
      title: "Configurações",
      description: "Parâmetros da unidade, branding e governança local.",
      stats: [
        { label: "Domínio", value: "Config.", icon: ShieldCheck },
        { label: "Branding", value: "Ativo", icon: Sparkles },
        { label: "Integrações", value: "5", icon: Layers3 },
        { label: "Compliance", value: "OK", icon: Trophy },
      ],
      chart: [
        { name: "Brand", value: 88 },
        { name: "Billing", value: 91 },
        { name: "Segurança", value: 94 },
      ],
      showChart: false,
      highlights: [
        "Controle de marca, textos e parâmetros da academia.",
        "Configurações de cobrança, notificações e equipe.",
        "Base para white-label em nível global.",
      ],
      table: {
        columns: ["Parâmetro", "Valor", "Status"],
        rows: [
          ["Primary color", "#28a8ff", "Ativo"],
          ["Domínio", "downtown.fitprime.app", "Ativo"],
          ["Bloqueio automático", "Habilitado", "Ativo"],
        ],
      },
    },
  },
  ULTRA_ADMIN: {
    tenants: {
      title: "Academias",
      description: "Governança de tenants, status operacional e expansão da rede.",
      stats: [
        { label: "Ativas", value: "48", icon: Layers3 },
        { label: "Trials", value: "6", icon: Sparkles },
        { label: "Past due", value: "4", icon: ShieldCheck },
        { label: "Premium", value: "31", icon: Trophy },
      ],
      chart: [
        { name: "SP", value: 20 },
        { name: "RJ", value: 10 },
        { name: "MG", value: 8 },
        { name: "Sul", value: 10 },
      ],
      showChart: false,
      highlights: [
        "Ativação, suspensão e configuração por tenant.",
        "Controle de domínios, branding e plano contratado.",
        "Pronto para crescimento multiunidade e franquias.",
      ],
      table: {
        columns: ["Academia", "Plano", "Status"],
        rows: [
          ["FitPrime Downtown", "Premium", "Ativo"],
          ["Athletica Center", "Premium", "Past due"],
          ["Prime Health Club", "Basic", "Trial"],
        ],
      },
    },
    users: {
      title: "Usuários",
      description: "Gestão consolidada de usuários da plataforma e perfis administrativos.",
      stats: [
        { label: "Total", value: "18.420", icon: Users },
        { label: "Admins", value: "126", icon: ShieldCheck },
        { label: "Professores", value: "382", icon: Dumbbell },
        { label: "Alunos", value: "17.912", icon: Sparkles },
      ],
      chart: [
        { name: "Aluno", value: 17912 },
        { name: "Coach", value: 382 },
        { name: "Admin", value: 126 },
      ],
      showChart: false,
      highlights: [
        "Controle operacional de usuários entre tenants.",
        "Trilha de permissões para governança da operação.",
        "Base para suporte e auditoria interna.",
      ],
      table: {
        columns: ["Perfil", "Qtd", "Status"],
        rows: [
          ["Aluno", "17.912", "Ativo"],
          ["Professor", "382", "Ativo"],
          ["Admin", "126", "Ativo"],
        ],
      },
    },
    finance: {
      title: "Financeiro",
      description: "Receita global, inadimplência e performance comercial do SaaS.",
      stats: [
        { label: "MRR global", value: "R$ 412.800", icon: CreditCard },
        { label: "ARPA", value: "R$ 8.600", icon: BarChart3 },
        { label: "Churn logo", value: "2.8%", icon: ShieldCheck },
        { label: "Expansão", value: "R$ 64 mil", icon: Trophy },
      ],
      chart: [
        { name: "Jan", value: 260 },
        { name: "Fev", value: 302 },
        { name: "Mar", value: 356 },
        { name: "Abr", value: 412 },
      ],
      showChart: false,
      highlights: [
        "Visão de receita por tenant, plano e estágio de ciclo de vida.",
        "Monitoramento de inadimplência e recuperação.",
        "Fundação para relatório executivo da plataforma.",
      ],
      table: {
        columns: ["Métrica", "Valor", "Tendência"],
        rows: [
          ["MRR", "R$ 412.800", "Alta"],
          ["Churn", "2.8%", "Estável"],
          ["Expansion", "R$ 64 mil", "Alta"],
        ],
      },
    },
    analytics: {
      title: "Analytics",
      description: "Leitura de uso da plataforma, retenção e adoção de features.",
      stats: [
        { label: "WAU", value: "12.8k", icon: Activity },
        { label: "Adesão IA", value: "38%", icon: BrainCircuit },
        { label: "Chat usage", value: "61%", icon: MessageSquareText },
        { label: "NPS médio", value: "71", icon: Trophy },
      ],
      chart: [
        { name: "Core", value: 71 },
        { name: "Payments", value: 52 },
        { name: "AI", value: 38 },
        { name: "Chat", value: 61 },
      ],
      showChart: true,
      chartLabel: "Dados agregados",
      chartTitle: "Adoção da plataforma",
      highlights: [
        "Analytics moderno para produto SaaS com visão de feature adoption.",
        "Insights para priorização comercial e roadmap.",
        "Integração preparada para observabilidade e Sentry.",
      ],
      table: {
        columns: ["Feature", "Adoção", "Status"],
        rows: [
          ["Dashboard", "92%", "Saudável"],
          ["Payments", "52%", "Crescendo"],
          ["AI", "38%", "Oportunidade"],
        ],
      },
    },
    logs: {
      title: "Logs",
      description: "Auditoria, eventos críticos e rastreabilidade operacional.",
      stats: [
        { label: "Eventos hoje", value: "12.480", icon: ShieldCheck },
        { label: "Críticos", value: "4", icon: Sparkles },
        { label: "Webhooks", value: "312", icon: MessageSquareText },
        { label: "Erros monitorados", value: "7", icon: Activity },
      ],
      chart: [
        { name: "00h", value: 8 },
        { name: "08h", value: 32 },
        { name: "16h", value: 22 },
        { name: "20h", value: 18 },
      ],
      showChart: false,
      highlights: [
        "Audit log por tenant, ator, entidade e payload.",
        "Integração com Sentry para incidentes em produção.",
        "Base para compliance e troubleshooting rápido.",
      ],
      table: {
        columns: ["Evento", "Origem", "Status"],
        rows: [
          ["subscription.updated", "Stripe", "OK"],
          ["tenant.blocked", "System", "OK"],
          ["ai.diet.generated", "OpenAI", "OK"],
        ],
      },
    },
    settings: {
      title: "Configurações Globais",
      description: "Padrões da plataforma, white-label e parâmetros centrais.",
      stats: [
        { label: "White-labels", value: "14", icon: Layers3 },
        { label: "Domínios", value: "52", icon: ShieldCheck },
        { label: "Integrações", value: "8", icon: Sparkles },
        { label: "Status", value: "Estável", icon: Trophy },
      ],
      chart: [
        { name: "Branding", value: 80 },
        { name: "Domains", value: 92 },
        { name: "Security", value: 96 },
      ],
      showChart: false,
      highlights: [
        "Configuração global para tenants, temas e parâmetros da operação.",
        "Base pronta para white-label avançado por academia.",
        "Governança central de recursos, limites e branding.",
      ],
      table: {
        columns: ["Item", "Valor", "Situação"],
        rows: [
          ["Tema padrão", "Dark Neon", "Ativo"],
          ["Billing provider", "Stripe", "Ativo"],
          ["Realtime provider", "Pusher", "Ativo"],
        ],
      },
    },
  },
};
