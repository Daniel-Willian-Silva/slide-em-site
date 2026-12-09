export type PresenterId = 1 | 2 | 3;

export type AccentKey = 'cyan' | 'emerald' | 'purple' | 'amber' | 'red';

export type SlideLayoutKind =
  | 'cover'
  | 'dual-image-intro'
  | 'three-pillars'
  | 'context-metrics'
  | 'platform-overview'
  | 'technologies'
  | 'backend-arch'
  | 'frontend-arch'
  | 'frontend-experience'
  | 'real-screens'
  | 'cyberbot-split'
  | 'closing-qr';

export interface PresenterGroup {
  id: PresenterId;
  label: string;
  roleTitle: string;
  slideRange: string;
  summary: string;
  accent: AccentKey;
}

export interface SlideDefinition {
  number: number;
  pageLabel: string;
  presenter: PresenterId;
  layout: SlideLayoutKind;
  pill: string;
  title: string;
  subtitle: string;
  hasImagePlaceholder: boolean;
  imageNote?: string;
  presenterCues: string[];
}

export const SLIDE_PALETTE = {
  bg: '060B14',
  card: '0D1729',
  cardBorder: '1E3250',
  pillBg: '09182D',
  circleFill: '0A1826',
  circleBorder: '132B40',
  white: 'F8FAFC',
  muted: 'CBD5E1',
  subtle: '8FA1B5',
  cyan: '00C2E0',
  emerald: '10B981',
  purple: 'A855F7',
  amber: 'F59E0B',
  red: 'EF4444',
} as const;

export const ACCENT_HEX: Record<AccentKey, string> = {
  cyan: '#00C2E0',
  emerald: '#10B981',
  purple: '#A855F7',
  amber: '#F59E0B',
  red: '#EF4444',
};

export const PRESENTERS: PresenterGroup[] = [
  {
    id: 1,
    label: 'Integrante 1',
    roleTitle: 'Introdução, Contexto e Plataforma',
    slideRange: 'Slides 01 a 06',
    summary: 'Abertura, temas visuais e acessibilidade, os 3 pilares da Cultura Digital, por que o projeto é necessário e o que é o CyberTech.',
    accent: 'cyan',
  },
  {
    id: 2,
    label: 'Integrante 2',
    roleTitle: 'Tecnologias e Arquitetura',
    slideRange: 'Slides 07 a 10',
    summary: 'Stack completa (Front, Back, IA, Design/Infra), arquitetura do Back-end, arquitetura do Front-end e cuidados práticos da interface.',
    accent: 'emerald',
  },
  {
    id: 3,
    label: 'Integrante 3',
    roleTitle: 'Telas, CyberBot IA e Encerramento',
    slideRange: 'Slides 11 a 14',
    summary: 'Demonstração dos módulos reais, CyberBot em dois slides (motor IA + contingência offline/LGPD) e agradecimento final com QR Code.',
    accent: 'purple',
  },
];

export const SLIDES: SlideDefinition[] = [
  {
    number: 1,
    pageLabel: '01 / 14',
    presenter: 1,
    layout: 'cover',
    pill: 'CyberTech',
    title: 'CULTURA DIGITAL NAS ESCOLAS',
    subtitle: 'Segurança Digital, Proteção de Dados e Uso Adequado de Inteligência Artificial',
    hasImagePlaceholder: false,
    presenterCues: [
      'Dar boas-vindas e apresentar o grupo de Sistemas de Informação (Uninassau Olinda, 2026).',
      'Contextualizar a ação prática de extensão feita com 53 estudantes no Sesc Casa Amarela.',
      'Anunciar os 3 grandes eixos da fala: Segurança Digital, Proteção de Dados e Uso Ético de IA.',
    ],
  },
  {
    number: 2,
    pageLabel: '02 / 14',
    presenter: 1,
    layout: 'dual-image-intro',
    pill: 'INTRODUÇÃO • EXPERIÊNCIA VISUAL',
    title: 'Modo Claro e Modo Escuro',
    subtitle: 'Alternância instantânea de tema para garantir leitura confortável em salas claras ou ambientes escuros.',
    hasImagePlaceholder: true,
    imageNote: 'Espaços reservados no slide para você colar os prints atualizados do Modo Claro (esquerda) e Modo Escuro (direita).',
    presenterCues: [
      'Explicar que o site permite trocar entre Modo Claro e Modo Escuro com um clique.',
      'Modo Claro: ideal para projetores de sala de aula e ambientes muito iluminados.',
      'Modo Escuro: reduz o cansaço visual para uso prolongado e conversa com a estética jovem.',
    ],
  },
  {
    number: 3,
    pageLabel: '03 / 14',
    presenter: 1,
    layout: 'dual-image-intro',
    pill: 'INTRODUÇÃO • INCLUSÃO DIGITAL',
    title: 'Acessibilidade',
    subtitle: 'Recursos pensados para que qualquer estudante navegue, leia e interaja sem barreiras.',
    hasImagePlaceholder: true,
    imageNote: 'Espaços reservados no slide para você colar os prints atualizados dos recursos de Acessibilidade.',
    presenterCues: [
      'Destacar o modo de alto contraste (Normal / Alerta) para facilitar a leitura.',
      'Lembrar que todo o site funciona pelo teclado (Tab, Enter, Esc) e usa HTML semântico para leitores de tela.',
      'Citar o respeito à redução de movimento e os sons opcionais (começam desligados).',
    ],
  },
  {
    number: 4,
    pageLabel: '04 / 14',
    presenter: 1,
    layout: 'three-pillars',
    pill: 'TEMA DO PROJETO',
    title: 'Cultura Digital nas Escolas',
    subtitle: 'Três pilares centrais para formar jovens conscientes e preparados no ambiente online.',
    hasImagePlaceholder: false,
    presenterCues: [
      'Pilar 1 (Segurança): phishing, golpes no Pix, jogos online e uso de senha forte + MFA.',
      'Pilar 2 (LGPD): não expor rotina, endereço ou escola e saber reagir a assédio/aliciamento.',
      'Pilar 3 (IA Ética): usar IA para aprender sem plágio e checando fake news e deepfakes.',
    ],
  },
  {
    number: 5,
    pageLabel: '05 / 14',
    presenter: 1,
    layout: 'context-metrics',
    pill: 'CONTEXTO',
    title: 'Por que esse projeto é necessário hoje?',
    subtitle: 'Indicadores recentes mostram o avanço dos golpes digitais e dos riscos no uso da tecnologia.',
    hasImagePlaceholder: false,
    presenterCues: [
      'Chamar atenção para os 83,2% que temem golpes digitais — quase igual ao medo de roubo armado.',
      'Mostrar o salto de +429,8% nos estelionatos (2,26 milhões) e 1 em cada 4 brasileiros lesados em 12 meses.',
      'Conectar com UNICEF e MIT: jovens precisam aprender cedo a usar IA sem dependência cognitiva.',
    ],
  },
  {
    number: 6,
    pageLabel: '06 / 14',
    presenter: 1,
    layout: 'platform-overview',
    pill: 'SOBRE O SITE',
    title: 'O que é a plataforma CyberTech',
    subtitle: 'Ambiente web responsivo, acessível e gamificado para aprender segurança digital na prática.',
    hasImagePlaceholder: false,
    presenterCues: [
      'Explicar a abordagem acolhedora: exemplos do dia a dia (jogos, WhatsApp, redes sociais).',
      'Falar da metodologia dos Guias em 5 Passos: Entenda → Reconheça → Previna-se → Saiba Agir → Revise.',
      'Fechar passando a palavra para o Integrante 2: citar o Quiz (10 questões), o CyberBot e o modo offline.',
    ],
  },
  {
    number: 7,
    pageLabel: '07 / 14',
    presenter: 2,
    layout: 'technologies',
    pill: 'TECNOLOGIAS',
    title: 'Tecnologias utilizadas no projeto',
    subtitle: 'Stack moderna separada em Front-end, Back-end, microsserviço de Chatbot IA e Design & Infraestrutura.',
    hasImagePlaceholder: false,
    presenterCues: [
      'Front-end: Angular 22 (Standalone), TypeScript, HTML5/CSS3 (Glassmorphism), Web Audio API e Nginx.',
      'Back-end: Java 21 + Spring Boot (API REST), Maven, sanitização de entrada e CORS restrito.',
      'Chatbot & IA: Python 3.11 + FastAPI, LangChain + Groq Cloud (Llama 3.3 70B) + Motor Offline (+100 regras).',
      'Design & Infra: protótipo no Figma, Docker/Compose para subir tudo fácil, Vitest & JUnit e foco em LGPD.',
    ],
  },
  {
    number: 8,
    pageLabel: '08 / 14',
    presenter: 2,
    layout: 'backend-arch',
    pill: 'ARQUITETURA DO BACK-END',
    title: 'Arquitetura do Back-end',
    subtitle: 'Dois serviços independentes via HTTP: API principal em Java/Spring Boot e serviço de IA em Python/FastAPI.',
    hasImagePlaceholder: false,
    presenterCues: [
      'Explicar o caminho da pergunta: Front-end envia POST /api/chat para o Spring Boot (porta 8080).',
      'O Spring Boot valida/sanitiza (DTOs + CORS) e encaminha via HTTP/WebClient ao FastAPI (porta 8000).',
      'O FastAPI consulta o Groq LLM com a base educativa ou ativa a contingência offline se não houver internet.',
    ],
  },
  {
    number: 9,
    pageLabel: '09 / 14',
    presenter: 2,
    layout: 'frontend-arch',
    pill: 'ARQUITETURA DO FRONT-END',
    title: 'Arquitetura do Front-end do CyberTech',
    subtitle: 'Aplicação SPA modular desenvolvida em Angular para garantir organização, manutenção e agilidade.',
    hasImagePlaceholder: false,
    presenterCues: [
      'Mostrar as camadas do Angular: app/ (orquestração), core/ (dados pedagógicos), services/ e styles.css.',
      'Destacar os 3 serviços principais: chat.service.ts, theme.service.ts e tactical-audio.service.ts.',
      'Resumir as 5 funcionalidades entregues ao aluno: Conteúdo, CyberBot, Quiz, FAQ e Canais de Ajuda.',
    ],
  },
  {
    number: 10,
    pageLabel: '10 / 14',
    presenter: 2,
    layout: 'frontend-experience',
    pill: 'EXPERIÊNCIA DO FRONT-END',
    title: 'Front-end: Experiência, Acessibilidade e Privacidade',
    subtitle: 'Cinco pilares práticos pensados para uso em laboratório escolar, celular pessoal e proteção de dados.',
    hasImagePlaceholder: false,
    presenterCues: [
      '01 Telas: funciona bem no computador da escola e no celular, ajustando animações para manter leveza.',
      '02 Acessibilidade & 03 Sons/Visuais: teclado, redução de movimento, áudio opcional desligado e tema claro/escuro.',
      '04 Sem interrupções & 05 Privacidade: temas/quiz funcionam mesmo sem IA e o site lembra de nunca enviar senhas.',
      'Passar a palavra para o Integrante 3 mostrar os módulos visuais e o CyberBot.',
    ],
  },
  {
    number: 11,
    pageLabel: '11 / 14',
    presenter: 3,
    layout: 'real-screens',
    pill: 'AMOSTRA VISUAL DO FRONT-END',
    title: 'Telas reais da plataforma CyberTech',
    subtitle: 'Quatro módulos centrais criados para tornar o aprendizado visual, guiado e interativo.',
    hasImagePlaceholder: true,
    imageNote: 'Cada bloco tem uma moldura vazia à esquerda para você inserir as novas capturas de tela da plataforma atualizada.',
    presenterCues: [
      'Tela Inicial (Hero): apresenta o tema de forma direta com atalhos rápidos para os guias e para o Quiz.',
      'Catálogo de Temas: organiza os 11 assuntos com filtros para o aluno achar rápido o que precisa.',
      'Guia Didático (Modal): abre o passo a passo (Entenda → Revise) com botão direto para chamar o CyberBot.',
      'Quiz Prático: 10 cenários do cotidiano escolar com explicação imediata para fixar o aprendizado.',
    ],
  },
  {
    number: 12,
    pageLabel: '12 / 14',
    presenter: 3,
    layout: 'cyberbot-split',
    pill: 'CHATBOT CYBERBOT IA • PARTE 1 DE 2',
    title: 'CyberBot: Dúvidas em Segurança Digital',
    subtitle: 'Assistente inteligente integrado ao currículo pedagógico para orientar estudantes em linguagem acessível.',
    hasImagePlaceholder: true,
    imageNote: 'Moldura à esquerda reservada para o print atualizado da tela principal do CyberBot.',
    presenterCues: [
      'Explicar o papel do Groq LLM (Llama 3.3 70B): gera respostas claras, empáticas e alinhadas aos 11 temas.',
      'Mostrar os atalhos de produtividade: 6 perguntas rápidas na tela inicial e botão "Perguntar ao CyberBot" dentro dos guias.',
      'Reforçar o fluxo em tempo real: Front-end → Spring Boot (/api/chat) → FastAPI + base pedagógica do projeto.',
    ],
  },
  {
    number: 13,
    pageLabel: '13 / 14',
    presenter: 3,
    layout: 'cyberbot-split',
    pill: 'CHATBOT CYBERBOT IA • PARTE 2 DE 2',
    title: 'CyberBot: Contingência Offline e Proteção Infantil',
    subtitle: 'Resiliência garantida em escolas sem internet estável e barreiras ativas de segurança conforme a LGPD.',
    hasImagePlaceholder: true,
    imageNote: 'Moldura à esquerda reservada para o print atualizado de resposta/proteção do CyberBot.',
    presenterCues: [
      'Contingência Offline: motor local com +100 regras por palavras-chave garante resposta mesmo sem internet ou chave de API.',
      'Privacidade (LGPD): não pede login, não salva dados pessoais e exibe aviso constante contra envio de senhas ou endereço.',
      'Proteção Infantil: em casos de assédio, golpe ou risco, orienta procurar pais/professores, guardar provas e ligar para o Disque 100.',
    ],
  },
  {
    number: 14,
    pageLabel: '14 / 14',
    presenter: 3,
    layout: 'closing-qr',
    pill: 'AGRADECIMENTO',
    title: 'Muito Obrigado!',
    subtitle: 'CyberTech — Cultura Digital, Segurança e Ética nas Escolas.',
    hasImagePlaceholder: false,
    presenterCues: [
      'Agradecer ao Sesc Casa Amarela, aos educadores e aos 53 estudantes participantes.',
      'Citar a equipe de Sistemas de Informação e convidar o público a testar a plataforma pelo QR Code.',
    ],
  },
];

// Detailed content structures shared between SlideCanvas and pptxBuilder so both stay 100% in sync!

export const SLIDE_2_COLUMNS = [
  {
    header: 'Modo claro',
    placeholder: 'Inserir captura atualizada: Modo Claro',
    accent: 'cyan' as AccentKey,
    cues: [
      'Ideal para salas bem iluminadas e projeção em datashow',
      'Alto contraste escuro sobre fundo claro para leitura nítida',
      'Troca instantânea preservando foco e posição na página',
    ],
  },
  {
    header: 'Modo escuro',
    placeholder: 'Inserir captura atualizada: Modo Escuro',
    accent: 'purple' as AccentKey,
    cues: [
      'Reduz fadiga ocular em ambientes com pouca iluminação',
      'Mantém a identidade visual CyberTech com foco nos cards',
      'Escolha confortável e familiar para uso diário pelos jovens',
    ],
  },
];

export const SLIDE_3_COLUMNS = [
  {
    header: 'Contraste & Leitura',
    placeholder: 'Inserir captura: Modo Alerta / Alto Contraste',
    accent: 'emerald' as AccentKey,
    cues: [
      'Alternância entre contraste Normal e Modo Alerta',
      'HTML semântico compatível com leitores de tela',
      'Respeita preferência de menos movimento (prefers-reduced-motion)',
    ],
  },
  {
    header: 'Navegação & Áudio Opcional',
    placeholder: 'Inserir captura: Navegação e Controles Acessíveis',
    accent: 'cyan' as AccentKey,
    cues: [
      'Navegação completa por teclado (Tab, Enter e Esc)',
      'Linguagem direta e hierarquia clara para estudantes',
      'Efeitos sonoros táticos opcionais (iniciam desligados)',
    ],
  },
];

export const SLIDE_4_PILLARS = [
  {
    title: 'Segurança Digital',
    accent: 'cyan' as AccentKey,
    description:
      'Reconhecer golpes, links falsos (phishing), fraudes no Pix, malwares e criar senhas fortes com verificação em duas etapas (MFA).',
    cues: [
      'Exemplos reais: jogos online, falsos prêmios e WhatsApp',
      'Hábito preventivo: desconfiar de urgência e checar remetente',
    ],
  },
  {
    title: 'Proteção de Dados (LGPD)',
    accent: 'emerald' as AccentKey,
    description:
      'Proteger a privacidade nas redes sociais, evitar exposição de rotina e dados pessoais e saber reagir a assédio ou aliciamento.',
    cues: [
      'Não expor: escola, endereço, documentos, senhas ou rotina',
      'Como agir: bloquear, salvar evidências e avisar responsáveis',
    ],
  },
  {
    title: 'Uso Adequado de IA',
    accent: 'purple' as AccentKey,
    description:
      'Usar a Inteligência Artificial como apoio ético nos estudos — sem plágio, sem dependência e checando deepfakes e fake news.',
    cues: [
      'Senso crítico: conferir fontes antes de confiar ou repassar',
      'Autonomia escolar: IA como apoio de estudo, não substituta',
    ],
  },
];

export const SLIDE_5_METRICS = [
  {
    value: '83,2%',
    label: 'Temem golpes digitais',
    detail: 'Percentual próximo ao medo de roubo à mão armada (82,3%).\n(FBSP / Datafolha, 2026)',
    accent: 'red' as AccentKey,
  },
  {
    value: '2,26 Mi',
    label: 'Estelionatos em 2025',
    detail: 'Crescimento de +429,8% desde 2018, somando golpes físicos e virtuais.\n(20º Anuário de Seg. Pública)',
    accent: 'amber' as AccentKey,
  },
  {
    value: '24%',
    label: 'Perderam dinheiro online',
    detail: '1 em cada 4 brasileiros (16+ anos) foi vítima financeira em 12 meses.\n(DataSenado, 2024)',
    accent: 'cyan' as AccentKey,
  },
];

export const SLIDE_5_BOTTOM =
  'Além dos golpes financeiros, relatórios de pesquisa (UNICEF, MIT) apontam riscos de dependência cognitiva e exposição de jovens com ferramentas de IA — reforçando a importância da educação preventiva nas escolas (como a intervenção com 53 alunos no Sesc Casa Amarela).';

export const SLIDE_6_CARDS = [
  {
    title: 'Abordagem Acolhedora',
    accent: 'cyan' as AccentKey,
    text: 'Transforma temas técnicos em guias fáceis, com exemplos reais de jogos online, WhatsApp, redes sociais e ferramentas de IA.',
    cue: 'Foco: falar a língua do aluno sem termos intimidadores.',
  },
  {
    title: 'Guias em 5 Passos (11 Temas)',
    accent: 'cyan' as AccentKey,
    text: 'Cada tema possui card interativo e modal didático estruturado: Entenda → Reconheça → Previna-se → Saiba Agir → Revise.',
    cue: 'Foco: da teoria à reação prática em caso de risco.',
  },
  {
    title: 'Quiz + CyberBot IA',
    accent: 'emerald' as AccentKey,
    text: 'Quiz de 10 questões com explicação imediata, FAQ e integração direta dos guias com o assistente virtual educativo.',
    cue: 'Foco: testar decisões reais e tirar dúvidas na hora.',
  },
  {
    title: 'Acessibilidade & Offline',
    accent: 'purple' as AccentKey,
    text: 'HTML semântico, alto contraste (Normal/Alerta), navegação por teclado e cópia offline dos materiais para uso em sala.',
    cue: 'Foco: funcionar em qualquer escola, mesmo sem internet.',
  },
];

export const SLIDE_7_STACK = [
  {
    category: 'Front-end',
    accent: 'cyan' as AccentKey,
    items: [
      { name: 'Angular 22 (Standalone)', role: 'SPA modular e reativa' },
      { name: 'TypeScript', role: 'Tipagem segura e escalável' },
      { name: 'HTML5 & CSS3', role: 'Glassmorphism responsivo' },
      { name: 'Web Audio API & Nginx', role: 'Áudio opcional e servidor leve' },
    ],
  },
  {
    category: 'Back-end',
    accent: 'emerald' as AccentKey,
    items: [
      { name: 'Java 21 (JDK)', role: 'Base robusta e estável' },
      { name: 'Spring Boot (API REST)', role: 'Rotas e orquestração' },
      { name: 'Maven (mvnw)', role: 'Build e dependências' },
      { name: 'Sanitização & CORS restrito', role: 'Proteção nas requisições' },
    ],
  },
  {
    category: 'Chatbot & IA',
    accent: 'purple' as AccentKey,
    items: [
      { name: 'Python 3.11 & FastAPI', role: 'Microsserviço ágil de IA' },
      { name: 'LangChain + Groq Cloud', role: 'Conexão com modelo LLM' },
      { name: 'Llama 3.3 70B Versatile', role: 'Respostas educativas claras' },
      { name: 'Motor Offline (+100 regras)', role: 'Contingência sem internet' },
    ],
  },
  {
    category: 'Design & Infra',
    accent: 'amber' as AccentKey,
    items: [
      { name: 'Figma (Protótipo UX/UI)', role: 'Fluxo e identidade visual' },
      { name: 'Docker & Docker Compose', role: 'Containers padronizados' },
      { name: 'Vitest & JUnit', role: 'Testes automatizados' },
      { name: 'Privacidade (LGPD)', role: 'Sem cadastro nem coleta' },
    ],
  },
];

export const SLIDE_10_POINTS = [
  {
    num: '01',
    title: 'Adaptação a qualquer tela',
    accent: 'amber' as AccentKey,
    text: 'Funciona com leveza no computador da escola, tablet ou celular do aluno, ajustando layout e efeitos visuais automaticamente.',
  },
  {
    num: '02',
    title: 'Acessibilidade e conforto',
    accent: 'purple' as AccentKey,
    text: 'Permite navegação completa pelo teclado (Tab/Enter/Esc), alto contraste e respeita quem prefere menos movimento na tela.',
  },
  {
    num: '03',
    title: 'Sons e visuais',
    accent: 'emerald' as AccentKey,
    text: 'Os efeitos sonoros são opcionais (começam desligados para não atrapalhar a aula) e o visual alterna entre modo claro e escuro.',
  },
  {
    num: '04',
    title: 'Aprendizado sem interrupções',
    accent: 'cyan' as AccentKey,
    text: 'Mesmo sem resposta do assistente virtual ou sem internet, todos os 11 temas, o quiz, o FAQ e os canais de ajuda seguem ativos.',
  },
  {
    num: '05',
    title: 'Cuidado com a privacidade',
    accent: 'red' as AccentKey,
    text: 'Não exige login nem coleta dados pessoais, e a interface lembra ativamente o usuário de nunca digitar senhas ou endereço.',
  },
];

export const SLIDE_11_MODULES = [
  {
    title: 'Tela Inicial (Hero)',
    accent: 'cyan' as AccentKey,
    placeholder: 'Inserir print atualizado: Tela Inicial',
    description: 'Porta de entrada acolhedora com navegação rápida entre os módulos da plataforma.',
    bullets: [
      'Apresenta a missão do CyberTech de forma direta',
      'Atalhos imediatos para os Temas e para o Quiz Prático',
    ],
  },
  {
    title: 'Catálogo de Temas',
    accent: 'amber' as AccentKey,
    placeholder: 'Inserir print atualizado: Catálogo',
    description: 'Organiza os 11 temas educativos por categoria e busca rápida para o estudante.',
    bullets: [
      'Filtros temáticos: golpes, redes sociais, senhas e IA',
      'Cartões visuais pensados para leitura sem sobrecarga',
    ],
  },
  {
    title: 'Guia Didático (Modal)',
    accent: 'purple' as AccentKey,
    placeholder: 'Inserir print atualizado: Guia 5 Passos',
    description: 'Conteúdo aprofundado no formato padronizado em 5 etapas práticas.',
    bullets: [
      'Fluxo: Entenda → Reconheça → Previna-se → Saiba Agir → Revise',
      'Botão direto para tirar dúvidas específicas no CyberBot',
    ],
  },
  {
    title: 'Quiz Prático (10 Questões)',
    accent: 'emerald' as AccentKey,
    placeholder: 'Inserir print atualizado: Quiz Prático',
    description: 'Simula dilemas reais do cotidiano escolar para fixar o conteúdo de forma ativa.',
    bullets: [
      'Situações de WhatsApp, links suspeitos, jogos e IA',
      'Explicação educativa imediata após cada resposta',
    ],
  },
];

export const SLIDE_12_CARDS = [
  {
    title: 'Groq LLM (Llama 3.3 70B)',
    accent: 'purple' as AccentKey,
    text: 'Respostas claras, empáticas e alinhadas ao currículo pedagógico dos 11 temas — adaptadas para a faixa etária escolar.',
  },
  {
    title: 'Atalhos & Integração nos Guias',
    accent: 'cyan' as AccentKey,
    text: '6 perguntas rápidas prontas na tela inicial para destravar dúvidas comuns, além do botão "Perguntar ao CyberBot" dentro dos guias didáticos.',
  },
  {
    title: 'Comunicação em Tempo Real via API',
    accent: 'emerald' as AccentKey,
    text: 'O Front-end Angular envia a dúvida para /api/chat no Spring Boot (Java), que sanitiza a entrada e consulta o microsserviço FastAPI (Python).',
  },
];

export const SLIDE_13_CARDS = [
  {
    title: 'Contingência Offline (+100 Regras)',
    accent: 'amber' as AccentKey,
    text: 'Se a escola estiver sem internet ou sem chave de API ativa, o motor local por palavras-chave assume automaticamente e responde todos os temas.',
  },
  {
    title: 'Privacidade e LGPD na Prática',
    accent: 'cyan' as AccentKey,
    text: 'Uso sem cadastro e sem histórico pessoal salvo; avisos na tela lembram constantemente de nunca enviar senhas, CPF, fotos ou endereço.',
  },
  {
    title: 'Proteção Infantil & Canais de Ajuda',
    accent: 'red' as AccentKey,
    text: 'Ao identificar relatos de risco (assédio, extorsão ou golpe), orienta buscar pais/professores, guardar provas e acionar canais oficiais como o Disque 100.',
  },
];

export const SLIDE_14_DATA = {
  thanksHeading: 'Agradecemos ao Sesc Casa Amarela, aos educadores e aos 53 estudantes que participaram do projeto.',
  teamLabel: 'EQUIPE — SISTEMAS DE INFORMAÇÃO',
  membersCol1: [
    'Alexandre Costa Mafra II',
    'Anna Mirelly Evangelista Costa',
    'Daniel William da Silva',
    'Gabriel Arruda Caricchio',
    'Isaac Alvez Camelo Pessoa',
  ],
  membersCol2: [
    'Ingrid Motta Santos',
    'Jonathan Freitas de Campos',
    'Kauã Vinícius Correia',
    'Lara Ellen Nogueira de Arruda',
    'Marcos Matheus Gomes Nerys',
  ],
  footerTag: 'Projeto de Extensão • 2026',
  qrTitle: 'ACESSE A HOSPEDAGEM',
  qrCaption: 'Link / QR Code para acesso direto ao site.',
} as const;
