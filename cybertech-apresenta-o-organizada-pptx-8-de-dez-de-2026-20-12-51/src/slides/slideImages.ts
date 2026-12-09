/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DAS IMAGENS DOS SLIDES (SITE)
 * ============================================================================
 *
 * COMO ADICIONAR AS FOTOS QUE FALTAM:
 *
 *   1. Salve os prints/imagens (PNG, JPG ou WEBP) dentro da pasta:
 *        public/assets/slides/
 *
 *      Exemplo:
 *        public/assets/slides/modo-claro.png
 *
 *   2. Coloque o caminho da imagem no campo correspondente abaixo,
 *      sempre começando com '/assets/slides/':
 *
 *      Exemplo:
 *        slide02_modoClaro: '/assets/slides/modo-claro.png',
 *
 *   3. Enquanto algum campo ficar com '' (vazio), o slide continua exibindo
 *      a moldura tracejada padrão sem quebrar o layout.
 *
 * OBSERVAÇÃO: Este arquivo controla apenas as imagens exibidas no SITE.
 *             O gerador do arquivo PowerPoint (.pptx) continua intacto.
 * ============================================================================
 */

export const SLIDE_IMAGES = {
  // --------------------------------------------------------------------------
  // SLIDE 02 — Modo Claro e Modo Escuro
  // --------------------------------------------------------------------------
  /** Print da plataforma CyberTech no Modo Claro (esquerda) */
  slide02_modoClaro: '',

  /** Print da plataforma CyberTech no Modo Escuro (direita) */
  slide02_modoEscuro: '',

  // --------------------------------------------------------------------------
  // SLIDE 03 — Acessibilidade
  // --------------------------------------------------------------------------
  /** Print mostrando Modo Alerta / Alto Contraste (esquerda) */
  slide03_contrasteAlerta: '',

  /** Print mostrando navegação acessível / controles de acessibilidade (direita) */
  slide03_navegacaoAcessivel: '',

  // --------------------------------------------------------------------------
  // SLIDE 11 — Telas reais da plataforma CyberTech (4 módulos)
  // --------------------------------------------------------------------------
  /** Print da Tela Inicial (Hero) */
  slide11_telaInicial: '',

  /** Print do Catálogo de Temas */
  slide11_catalogoTemas: '',

  /** Print do Guia Didático (Modal em 5 Passos) */
  slide11_guiaDidatico: '',

  /** Print do Quiz Prático (10 Questões) */
  slide11_quizPratico: '',

  // --------------------------------------------------------------------------
  // SLIDE 12 — CyberBot (Parte 1 de 2)
  // --------------------------------------------------------------------------
  /** Print principal do CyberBot (chat e perguntas rápidas) */
  slide12_cyberbotPrincipal: '',

  // --------------------------------------------------------------------------
  // SLIDE 13 — CyberBot (Parte 2 de 2)
  // --------------------------------------------------------------------------
  /** Print complementar do CyberBot (resposta educativa, modo offline ou alerta LGPD) */
  slide13_cyberbotProtecao: '',
} as const;

export type SlideImageKey = keyof typeof SLIDE_IMAGES;

/** Mapeamento auxiliar usado pelo painel de ajuda abaixo do slide */
export const SLIDE_IMAGE_HINTS: Record<number, { key: SlideImageKey; label: string }[]> = {
  2: [
    { key: 'slide02_modoClaro', label: 'Modo Claro' },
    { key: 'slide02_modoEscuro', label: 'Modo Escuro' },
  ],
  3: [
    { key: 'slide03_contrasteAlerta', label: 'Contraste & Leitura' },
    { key: 'slide03_navegacaoAcessivel', label: 'Navegação & Áudio' },
  ],
  11: [
    { key: 'slide11_telaInicial', label: 'Tela Inicial (Hero)' },
    { key: 'slide11_catalogoTemas', label: 'Catálogo de Temas' },
    { key: 'slide11_guiaDidatico', label: 'Guia Didático (Modal)' },
    { key: 'slide11_quizPratico', label: 'Quiz Prático' },
  ],
  12: [{ key: 'slide12_cyberbotPrincipal', label: 'Tela principal do CyberBot' }],
  13: [{ key: 'slide13_cyberbotProtecao', label: 'Resposta / Offline / LGPD' }],
};
