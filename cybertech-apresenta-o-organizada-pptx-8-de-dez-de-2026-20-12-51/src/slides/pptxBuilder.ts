import PptxGenJS from 'pptxgenjs';
import {
  SLIDE_PALETTE,
  SLIDES,
  SLIDE_2_COLUMNS,
  SLIDE_3_COLUMNS,
  SLIDE_4_PILLARS,
  SLIDE_5_METRICS,
  SLIDE_5_BOTTOM,
  SLIDE_6_CARDS,
  SLIDE_7_STACK,
  SLIDE_10_POINTS,
  SLIDE_11_MODULES,
  SLIDE_12_CARDS,
  SLIDE_13_CARDS,
  SLIDE_14_DATA,
  type AccentKey,
  type SlideDefinition,
} from './deckData';

const FONT_MAIN = 'Calibri';

function accentHex(accent: AccentKey): string {
  return SLIDE_PALETTE[accent];
}

function addDecorations(
  slide: PptxGenJS.Slide,
  pres: PptxGenJS,
  def: SlideDefinition,
  circlePos: 'tl-br' | 'tr-bl' | 'tr-only' = 'tr-only'
): void {
  slide.background = { color: SLIDE_PALETTE.bg };

  if (circlePos === 'tl-br') {
    slide.addShape(pres.ShapeType.ellipse, {
      x: -0.9,
      y: -1.1,
      w: 2.8,
      h: 2.8,
      fill: { color: SLIDE_PALETTE.circleFill },
      line: { color: SLIDE_PALETTE.circleBorder, width: 1 },
    });
    slide.addShape(pres.ShapeType.ellipse, {
      x: 10.6,
      y: 5.5,
      w: 3.1,
      h: 3.1,
      fill: { color: SLIDE_PALETTE.circleFill },
      line: { color: SLIDE_PALETTE.circleBorder, width: 1 },
    });
  } else if (circlePos === 'tr-bl') {
    slide.addShape(pres.ShapeType.ellipse, {
      x: 11.1,
      y: -1.0,
      w: 2.6,
      h: 2.6,
      fill: { color: SLIDE_PALETTE.circleFill },
      line: { color: SLIDE_PALETTE.circleBorder, width: 1 },
    });
    slide.addShape(pres.ShapeType.ellipse, {
      x: -0.7,
      y: 5.8,
      w: 2.5,
      h: 2.5,
      fill: { color: SLIDE_PALETTE.circleFill },
      line: { color: SLIDE_PALETTE.circleBorder, width: 1 },
    });
  } else {
    slide.addShape(pres.ShapeType.ellipse, {
      x: 10.9,
      y: -0.8,
      w: 2.7,
      h: 2.7,
      fill: { color: SLIDE_PALETTE.circleFill },
      line: { color: SLIDE_PALETTE.circleBorder, width: 1 },
    });
  }

  // Speaker notes inside the PPTX for Presenter View
  const notesLines = [
    `Integrante ${def.presenter} • Slide ${def.pageLabel}`,
    '',
    'Pontos-chave para lembrar na fala:',
    ...def.presenterCues.map((c) => `• ${c}`),
  ];
  if (def.imageNote) {
    notesLines.push('', `Observação sobre imagem: ${def.imageNote}`);
  }
  slide.addNotes(notesLines.join('\n'));
}

function addStandardChrome(
  slide: PptxGenJS.Slide,
  pres: PptxGenJS,
  def: SlideDefinition
): void {
  // Top-left pill badge
  const pillWidth = Math.min(4.6, Math.max(2.6, def.pill.length * 0.125 + 0.55));
  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.65,
    y: 0.36,
    w: pillWidth,
    h: 0.3,
    rectRadius: 0.15,
    fill: { color: SLIDE_PALETTE.pillBg },
    line: { color: SLIDE_PALETTE.cyan, width: 0.85 },
  });
  slide.addText(def.pill, {
    x: 0.65,
    y: 0.36,
    w: pillWidth,
    h: 0.3,
    align: 'center',
    valign: 'middle',
    fontFace: FONT_MAIN,
    fontSize: 9,
    bold: true,
    color: SLIDE_PALETTE.cyan,
    margin: 0,
  });

  // Top-right CYBERTECH label
  slide.addText('CYBERTECH', {
    x: 10.8,
    y: 0.38,
    w: 1.88,
    h: 0.25,
    align: 'right',
    fontFace: FONT_MAIN,
    fontSize: 9,
    color: SLIDE_PALETTE.subtle,
    charSpacing: 1.5,
    margin: 0,
  });

  // Title & Subtitle
  slide.addText(def.title, {
    x: 0.65,
    y: 0.72,
    w: 12.0,
    h: 0.45,
    fontFace: FONT_MAIN,
    fontSize: 23,
    bold: true,
    color: SLIDE_PALETTE.white,
    margin: 0,
  });

  slide.addText(def.subtitle, {
    x: 0.65,
    y: 1.16,
    w: 12.0,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 11,
    color: SLIDE_PALETTE.muted,
    margin: 0,
  });

  // Cyan horizontal divider line
  slide.addShape(pres.ShapeType.line, {
    x: 0.65,
    y: 1.5,
    w: 12.03,
    h: 0,
    line: { color: SLIDE_PALETTE.cyan, width: 1.25 },
  });

  // Footer
  slide.addText('Cultura Digital na Escola', {
    x: 0.65,
    y: 7.05,
    w: 5.0,
    h: 0.24,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    color: SLIDE_PALETTE.subtle,
    margin: 0,
  });

  slide.addText(def.pageLabel, {
    x: 11.4,
    y: 7.05,
    w: 1.28,
    h: 0.24,
    align: 'right',
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: SLIDE_PALETTE.cyan,
    margin: 0,
  });
}

function addAccentCard(
  slide: PptxGenJS.Slide,
  pres: PptxGenJS,
  opts: {
    x: number;
    y: number;
    w: number;
    h: number;
    accent: AccentKey;
    radius?: number;
  }
): void {
  slide.addShape(pres.ShapeType.roundRect, {
    x: opts.x,
    y: opts.y,
    w: opts.w,
    h: opts.h,
    rectRadius: opts.radius ?? 0.08,
    fill: { color: SLIDE_PALETTE.card },
    line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
  });
  slide.addShape(pres.ShapeType.rect, {
    x: opts.x,
    y: opts.y + 0.08,
    w: 0.06,
    h: opts.h - 0.16,
    fill: { color: accentHex(opts.accent) },
    line: { color: accentHex(opts.accent), width: 0 },
  });
}

function addImagePlaceholderBox(
  slide: PptxGenJS.Slide,
  pres: PptxGenJS,
  opts: {
    x: number;
    y: number;
    w: number;
    h: number;
    label: string;
  }
): void {
  slide.addShape(pres.ShapeType.roundRect, {
    x: opts.x,
    y: opts.y,
    w: opts.w,
    h: opts.h,
    rectRadius: 0.08,
    fill: { color: SLIDE_PALETTE.card },
    line: { color: SLIDE_PALETTE.cardBorder, width: 1.25, dashType: 'dash' },
  });
  slide.addText(opts.label, {
    x: opts.x + 0.2,
    y: opts.y,
    w: opts.w - 0.4,
    h: opts.h,
    align: 'center',
    valign: 'middle',
    fontFace: FONT_MAIN,
    fontSize: 10.5,
    color: SLIDE_PALETTE.subtle,
    margin: 0,
  });
}

export interface BuildPptxOptions {
  /** Base64 data URL ("data:image/png;base64,...") or raw file path for Slide 14 QR code */
  qrImageData?: string;
  qrImagePath?: string;
}

export async function buildCyberTechPptx(
  options: BuildPptxOptions = {}
): Promise<ArrayBuffer> {
  const pres = new PptxGenJS();
  pres.layout = 'LAYOUT_WIDE'; // 13.333" x 7.5" (16:9)
  pres.author = 'CyberTech — Sistemas de Informação (Uninassau Olinda)';
  pres.title = 'CyberTech — Cultura Digital nas Escolas';
  pres.subject = 'Segurança Digital, Proteção de Dados e Uso Adequado de IA';

  // ------------------------------------------------------------------
  // SLIDE 01 — CAPA
  // ------------------------------------------------------------------
  {
    const def = SLIDES[0];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tl-br');

    // Centered top capsule pill "CyberTech"
    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.8,
      y: 0.36,
      w: 11.73,
      h: 0.44,
      rectRadius: 0.22,
      fill: { color: SLIDE_PALETTE.pillBg },
      line: { color: SLIDE_PALETTE.cyan, width: 1 },
    });
    slide.addText('CyberTech', {
      x: 0.8,
      y: 0.36,
      w: 11.73,
      h: 0.44,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 11,
      bold: true,
      color: SLIDE_PALETTE.cyan,
      margin: 0,
    });

    // Main title
    slide.addText('CULTURA DIGITAL\nNAS ESCOLAS', {
      x: 1.0,
      y: 2.0,
      w: 11.33,
      h: 2.1,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 48,
      bold: true,
      color: SLIDE_PALETTE.white,
      lineSpacingMultiple: 1.12,
      margin: 0,
    });

    // Cyan subtitle
    slide.addText(
      'Segurança Digital, Proteção de Dados e Uso Adequado de\nInteligência Artificial',
      {
        x: 1.6,
        y: 4.55,
        w: 10.13,
        h: 0.95,
        align: 'center',
        valign: 'middle',
        fontFace: FONT_MAIN,
        fontSize: 18,
        bold: true,
        color: SLIDE_PALETTE.cyan,
        lineSpacingMultiple: 1.25,
        margin: 0,
      }
    );

    // Bottom left institutional text
    slide.addText(
      'Uninassau Olinda • Sistemas de Informação (2026)\nIntervenção com estudantes no Sesc Casa Amarela',
      {
        x: 0.25,
        y: 6.72,
        w: 6.5,
        h: 0.56,
        fontFace: FONT_MAIN,
        fontSize: 10,
        color: SLIDE_PALETTE.subtle,
        lineSpacingMultiple: 1.25,
        margin: 0,
      }
    );

    slide.addText(def.pageLabel, {
      x: 11.4,
      y: 7.02,
      w: 1.28,
      h: 0.24,
      align: 'right',
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: SLIDE_PALETTE.cyan,
      margin: 0,
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 02 — MODO CLARO & MODO ESCURO (Introdução)
  // ------------------------------------------------------------------
  {
    const def = SLIDES[1];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-bl');
    addStandardChrome(slide, pres, def);

    const colW = 5.75;
    const positions = [0.65, 6.93];

    SLIDE_2_COLUMNS.forEach((col, idx) => {
      const x = positions[idx];
      slide.addText(col.header, {
        x,
        y: 1.62,
        w: colW,
        h: 0.34,
        align: 'center',
        fontFace: FONT_MAIN,
        fontSize: 16,
        bold: true,
        color: SLIDE_PALETTE.white,
        margin: 0,
      });

      addImagePlaceholderBox(slide, pres, {
        x,
        y: 2.02,
        w: colW,
        h: 3.18,
        label: col.placeholder,
      });

      addAccentCard(slide, pres, {
        x,
        y: 5.34,
        w: colW,
        h: 1.5,
        accent: col.accent,
      });

      slide.addText(
        col.cues.map((cue) => ({
          text: `• ${cue}`,
          options: { breakLine: true },
        })),
        {
          x: x + 0.22,
          y: 5.44,
          w: colW - 0.34,
          h: 1.32,
          fontFace: FONT_MAIN,
          fontSize: 10.5,
          color: SLIDE_PALETTE.muted,
          lineSpacingMultiple: 1.28,
          valign: 'middle',
          margin: 0,
        }
      );
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 03 — ACESSIBILIDADE (Introdução)
  // ------------------------------------------------------------------
  {
    const def = SLIDES[2];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tl-br');
    addStandardChrome(slide, pres, def);

    const colW = 5.75;
    const positions = [0.65, 6.93];

    SLIDE_3_COLUMNS.forEach((col, idx) => {
      const x = positions[idx];
      slide.addText(col.header, {
        x,
        y: 1.62,
        w: colW,
        h: 0.34,
        align: 'center',
        fontFace: FONT_MAIN,
        fontSize: 15,
        bold: true,
        color: SLIDE_PALETTE.white,
        margin: 0,
      });

      addImagePlaceholderBox(slide, pres, {
        x,
        y: 2.02,
        w: colW,
        h: 3.18,
        label: col.placeholder,
      });

      addAccentCard(slide, pres, {
        x,
        y: 5.34,
        w: colW,
        h: 1.5,
        accent: col.accent,
      });

      slide.addText(
        col.cues.map((cue) => ({
          text: `• ${cue}`,
          options: { breakLine: true },
        })),
        {
          x: x + 0.22,
          y: 5.44,
          w: colW - 0.34,
          h: 1.32,
          fontFace: FONT_MAIN,
          fontSize: 10.5,
          color: SLIDE_PALETTE.muted,
          lineSpacingMultiple: 1.28,
          valign: 'middle',
          margin: 0,
        }
      );
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 04 — CULTURA DIGITAL NAS ESCOLAS (3 Pilares)
  // ------------------------------------------------------------------
  {
    const def = SLIDES[3];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    const cardW = 3.82;
    const gap = 0.285;
    SLIDE_4_PILLARS.forEach((pillar, idx) => {
      const x = 0.65 + idx * (cardW + gap);
      addAccentCard(slide, pres, {
        x,
        y: 1.78,
        w: cardW,
        h: 4.95,
        accent: pillar.accent,
      });

      // Badge inside card top
      slide.addShape(pres.ShapeType.roundRect, {
        x: x + 0.26,
        y: 2.02,
        w: 0.56,
        h: 0.56,
        rectRadius: 0.12,
        fill: { color: SLIDE_PALETTE.pillBg },
        line: { color: accentHex(pillar.accent), width: 1.2 },
      });
      slide.addText(`0${idx + 1}`, {
        x: x + 0.26,
        y: 2.02,
        w: 0.56,
        h: 0.56,
        align: 'center',
        valign: 'middle',
        fontFace: FONT_MAIN,
        fontSize: 14,
        bold: true,
        color: accentHex(pillar.accent),
        margin: 0,
      });

      slide.addText(pillar.title, {
        x: x + 0.26,
        y: 2.74,
        w: cardW - 0.44,
        h: 0.42,
        fontFace: FONT_MAIN,
        fontSize: 15,
        bold: true,
        color: accentHex(pillar.accent),
        margin: 0,
      });

      slide.addText(pillar.description, {
        x: x + 0.26,
        y: 3.24,
        w: cardW - 0.48,
        h: 1.7,
        fontFace: FONT_MAIN,
        fontSize: 11.5,
        color: SLIDE_PALETTE.white,
        lineSpacingMultiple: 1.32,
        valign: 'top',
        margin: 0,
      });

      // Subtle divider inside card
      slide.addShape(pres.ShapeType.line, {
        x: x + 0.26,
        y: 5.05,
        w: cardW - 0.52,
        h: 0,
        line: { color: SLIDE_PALETTE.cardBorder, width: 0.8 },
      });

      slide.addText(
        pillar.cues.map((c) => ({
          text: `• ${c}`,
          options: { breakLine: true },
        })),
        {
          x: x + 0.26,
          y: 5.2,
          w: cardW - 0.48,
          h: 1.3,
          fontFace: FONT_MAIN,
          fontSize: 10.5,
          color: SLIDE_PALETTE.muted,
          lineSpacingMultiple: 1.28,
          valign: 'top',
          margin: 0,
        }
      );
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 05 — POR QUE ESSE PROJETO É NECESSÁRIO HOJE?
  // ------------------------------------------------------------------
  {
    const def = SLIDES[4];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    const cardW = 3.82;
    const gap = 0.285;
    SLIDE_5_METRICS.forEach((m, idx) => {
      const x = 0.65 + idx * (cardW + gap);
      addAccentCard(slide, pres, {
        x,
        y: 1.78,
        w: cardW,
        h: 3.55,
        accent: m.accent,
      });

      slide.addText(m.value, {
        x: x + 0.28,
        y: 2.02,
        w: cardW - 0.5,
        h: 0.72,
        fontFace: FONT_MAIN,
        fontSize: 34,
        bold: true,
        color: accentHex(m.accent),
        margin: 0,
      });

      slide.addText(m.label, {
        x: x + 0.28,
        y: 2.82,
        w: cardW - 0.5,
        h: 0.36,
        fontFace: FONT_MAIN,
        fontSize: 14,
        bold: true,
        color: SLIDE_PALETTE.white,
        margin: 0,
      });

      slide.addText(m.detail, {
        x: x + 0.28,
        y: 3.36,
        w: cardW - 0.52,
        h: 1.65,
        fontFace: FONT_MAIN,
        fontSize: 11,
        color: SLIDE_PALETTE.muted,
        lineSpacingMultiple: 1.35,
        valign: 'top',
        margin: 0,
      });
    });

    // Bottom full-width context banner
    addAccentCard(slide, pres, {
      x: 0.65,
      y: 5.56,
      w: 12.03,
      h: 1.24,
      accent: 'purple',
    });

    slide.addText(SLIDE_5_BOTTOM, {
      x: 0.92,
      y: 5.66,
      w: 11.5,
      h: 1.04,
      fontFace: FONT_MAIN,
      fontSize: 11.5,
      color: SLIDE_PALETTE.muted,
      lineSpacingMultiple: 1.32,
      valign: 'middle',
      margin: 0,
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 06 — O QUE É A PLATAFORMA CYBERTECH
  // ------------------------------------------------------------------
  {
    const def = SLIDES[5];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    const cardW = 5.86;
    const cardH = 2.38;
    const coords = [
      { x: 0.65, y: 1.78 },
      { x: 6.82, y: 1.78 },
      { x: 0.65, y: 4.38 },
      { x: 6.82, y: 4.38 },
    ];

    SLIDE_6_CARDS.forEach((card, idx) => {
      const { x, y } = coords[idx];
      addAccentCard(slide, pres, {
        x,
        y,
        w: cardW,
        h: cardH,
        accent: card.accent,
      });

      slide.addText(card.title, {
        x: x + 0.28,
        y: y + 0.24,
        w: cardW - 0.48,
        h: 0.36,
        fontFace: FONT_MAIN,
        fontSize: 15,
        bold: true,
        color: accentHex(card.accent),
        margin: 0,
      });

      slide.addText(card.text, {
        x: x + 0.28,
        y: y + 0.7,
        w: cardW - 0.5,
        h: 1.0,
        fontFace: FONT_MAIN,
        fontSize: 11.5,
        color: SLIDE_PALETTE.white,
        lineSpacingMultiple: 1.32,
        valign: 'top',
        margin: 0,
      });

      slide.addText(card.cue, {
        x: x + 0.28,
        y: y + 1.82,
        w: cardW - 0.5,
        h: 0.34,
        fontFace: FONT_MAIN,
        fontSize: 10,
        bold: true,
        color: SLIDE_PALETTE.subtle,
        margin: 0,
      });
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 07 — TECNOLOGIAS UTILIZADAS NO PROJETO
  // ------------------------------------------------------------------
  {
    const def = SLIDES[6];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    const cardW = 2.83;
    const gap = 0.236;
    SLIDE_7_STACK.forEach((col, idx) => {
      const x = 0.65 + idx * (cardW + gap);
      addAccentCard(slide, pres, {
        x,
        y: 1.78,
        w: cardW,
        h: 4.95,
        accent: col.accent,
      });

      slide.addShape(pres.ShapeType.roundRect, {
        x: x + 0.24,
        y: 2.02,
        w: 0.48,
        h: 0.48,
        rectRadius: 0.1,
        fill: { color: SLIDE_PALETTE.pillBg },
        line: { color: accentHex(col.accent), width: 1.1 },
      });
      slide.addText(['{ }', 'API', 'IA', 'OPS'][idx], {
        x: x + 0.24,
        y: 2.02,
        w: 0.48,
        h: 0.48,
        align: 'center',
        valign: 'middle',
        fontFace: FONT_MAIN,
        fontSize: 10,
        bold: true,
        color: accentHex(col.accent),
        margin: 0,
      });

      slide.addText(col.category, {
        x: x + 0.24,
        y: 2.66,
        w: cardW - 0.4,
        h: 0.36,
        fontFace: FONT_MAIN,
        fontSize: 15,
        bold: true,
        color: accentHex(col.accent),
        margin: 0,
      });

      col.items.forEach((item, i) => {
        const iy = 3.22 + i * 0.84;
        slide.addText(`• ${item.name}`, {
          x: x + 0.24,
          y: iy,
          w: cardW - 0.4,
          h: 0.28,
          fontFace: FONT_MAIN,
          fontSize: 11,
          bold: true,
          color: SLIDE_PALETTE.white,
          margin: 0,
        });
        slide.addText(item.role, {
          x: x + 0.36,
          y: iy + 0.27,
          w: cardW - 0.52,
          h: 0.36,
          fontFace: FONT_MAIN,
          fontSize: 9.8,
          color: SLIDE_PALETTE.muted,
          margin: 0,
        });
      });
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 08 — ARQUITETURA DO BACK-END
  // ------------------------------------------------------------------
  {
    const def = SLIDES[7];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    // Top architecture flow row (y = 1.66 .. 3.26)
    // 1. Front-end Angular
    addAccentCard(slide, pres, { x: 0.65, y: 1.66, w: 1.85, h: 1.56, accent: 'cyan' });
    slide.addText('Front-end\n(Angular)', {
      x: 0.78,
      y: 1.82,
      w: 1.6,
      h: 0.62,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 12,
      bold: true,
      color: SLIDE_PALETTE.white,
      margin: 0,
    });
    slide.addText('Interface com o\nusuário (navegador)', {
      x: 0.78,
      y: 2.52,
      w: 1.6,
      h: 0.52,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 9,
      color: SLIDE_PALETTE.subtle,
      margin: 0,
    });

    // Arrow 1 -> Spring Boot
    slide.addText('POST /api/chat', {
      x: 2.52,
      y: 1.98,
      w: 1.05,
      h: 0.24,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 8.5,
      bold: true,
      color: SLIDE_PALETTE.cyan,
      margin: 0,
    });
    slide.addShape(pres.ShapeType.rightArrow, {
      x: 2.68,
      y: 2.26,
      w: 0.72,
      h: 0.24,
      fill: { color: SLIDE_PALETTE.cyan },
      line: { color: SLIDE_PALETTE.cyan, width: 0 },
    });
    slide.addText('{ "message": "..." }', {
      x: 2.5,
      y: 2.55,
      w: 1.1,
      h: 0.24,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 8,
      color: SLIDE_PALETTE.subtle,
      margin: 0,
    });

    // 2. Back-end Principal Java / Spring Boot
    slide.addShape(pres.ShapeType.roundRect, {
      x: 3.62,
      y: 1.66,
      w: 3.05,
      h: 1.56,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.emerald, width: 1 },
    });
    slide.addShape(pres.ShapeType.rect, {
      x: 3.62,
      y: 1.66,
      w: 3.05,
      h: 0.28,
      fill: { color: SLIDE_PALETTE.emerald },
      line: { color: SLIDE_PALETTE.emerald, width: 0 },
    });
    slide.addText('Back-end Principal — Java / Spring Boot', {
      x: 3.66,
      y: 1.66,
      w: 2.97,
      h: 0.28,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: SLIDE_PALETTE.bg,
      margin: 0,
    });
    slide.addText('API de Integração', {
      x: 3.78,
      y: 2.0,
      w: 2.75,
      h: 0.26,
      fontFace: FONT_MAIN,
      fontSize: 11,
      bold: true,
      color: SLIDE_PALETTE.white,
      margin: 0,
    });
    slide.addText(
      'Recebe requisições do front-end, organiza rotas e encaminha mensagens para a IA.',
      {
        x: 3.78,
        y: 2.27,
        w: 2.75,
        h: 0.56,
        fontFace: FONT_MAIN,
        fontSize: 9,
        color: SLIDE_PALETTE.muted,
        margin: 0,
      }
    );
    slide.addShape(pres.ShapeType.roundRect, {
      x: 4.35,
      y: 2.88,
      w: 1.6,
      h: 0.24,
      rectRadius: 0.12,
      fill: { color: SLIDE_PALETTE.pillBg },
      line: { color: SLIDE_PALETTE.emerald, width: 0.9 },
    });
    slide.addText('Porta: 8080', {
      x: 4.35,
      y: 2.88,
      w: 1.6,
      h: 0.24,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 8.5,
      bold: true,
      color: SLIDE_PALETTE.emerald,
      margin: 0,
    });

    // Arrow 2 -> FastAPI
    slide.addText('HTTP / WebClient', {
      x: 6.7,
      y: 1.98,
      w: 1.08,
      h: 0.24,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 8.5,
      bold: true,
      color: SLIDE_PALETTE.purple,
      margin: 0,
    });
    slide.addShape(pres.ShapeType.rightArrow, {
      x: 6.88,
      y: 2.26,
      w: 0.72,
      h: 0.24,
      fill: { color: SLIDE_PALETTE.purple },
      line: { color: SLIDE_PALETTE.purple, width: 0 },
    });
    slide.addText('Encaminha\nmensagem', {
      x: 6.7,
      y: 2.53,
      w: 1.08,
      h: 0.34,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 8,
      color: SLIDE_PALETTE.subtle,
      margin: 0,
    });

    // 3. Serviço de IA Python / FastAPI
    slide.addShape(pres.ShapeType.roundRect, {
      x: 7.82,
      y: 1.66,
      w: 3.0,
      h: 1.56,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.purple, width: 1 },
    });
    slide.addShape(pres.ShapeType.rect, {
      x: 7.82,
      y: 1.66,
      w: 3.0,
      h: 0.28,
      fill: { color: SLIDE_PALETTE.purple },
      line: { color: SLIDE_PALETTE.purple, width: 0 },
    });
    slide.addText('Serviço de IA — Python / FastAPI', {
      x: 7.86,
      y: 1.66,
      w: 2.92,
      h: 0.28,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: SLIDE_PALETTE.white,
      margin: 0,
    });
    slide.addText('Processamento Inteligente', {
      x: 7.98,
      y: 2.0,
      w: 2.7,
      h: 0.26,
      fontFace: FONT_MAIN,
      fontSize: 11,
      bold: true,
      color: SLIDE_PALETTE.white,
      margin: 0,
    });
    slide.addText(
      'Consulta o LLM (Groq) com o conteúdo educativo ou usa base local offline.',
      {
        x: 7.98,
        y: 2.27,
        w: 2.7,
        h: 0.56,
        fontFace: FONT_MAIN,
        fontSize: 9,
        color: SLIDE_PALETTE.muted,
        margin: 0,
      }
    );
    slide.addShape(pres.ShapeType.roundRect, {
      x: 8.5,
      y: 2.88,
      w: 1.65,
      h: 0.24,
      rectRadius: 0.12,
      fill: { color: SLIDE_PALETTE.pillBg },
      line: { color: SLIDE_PALETTE.purple, width: 0.9 },
    });
    slide.addText('Porta interna: 8000', {
      x: 8.5,
      y: 2.88,
      w: 1.65,
      h: 0.24,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 8.5,
      bold: true,
      color: SLIDE_PALETTE.purple,
      margin: 0,
    });

    // 4. Groq / LLM + Base Educativa stacked on right
    slide.addShape(pres.ShapeType.roundRect, {
      x: 11.02,
      y: 1.66,
      w: 1.66,
      h: 0.72,
      rectRadius: 0.06,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.amber, width: 0.9 },
    });
    slide.addText('Groq / LLM', {
      x: 11.1,
      y: 1.72,
      w: 1.5,
      h: 0.24,
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: SLIDE_PALETTE.amber,
      margin: 0,
    });
    slide.addText('Modelo que gera\nas respostas da IA.', {
      x: 11.1,
      y: 1.97,
      w: 1.5,
      h: 0.36,
      fontFace: FONT_MAIN,
      fontSize: 8,
      color: SLIDE_PALETTE.muted,
      margin: 0,
    });

    slide.addShape(pres.ShapeType.roundRect, {
      x: 11.02,
      y: 2.48,
      w: 1.66,
      h: 0.74,
      rectRadius: 0.06,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.emerald, width: 0.9 },
    });
    slide.addText('Base Educativa', {
      x: 11.1,
      y: 2.54,
      w: 1.5,
      h: 0.24,
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: SLIDE_PALETTE.emerald,
      margin: 0,
    });
    slide.addText('Contingência local\n(+100 regras offline).', {
      x: 11.1,
      y: 2.79,
      w: 1.5,
      h: 0.36,
      fontFace: FONT_MAIN,
      fontSize: 8,
      color: SLIDE_PALETTE.muted,
      margin: 0,
    });

    // Middle two detail panels (y = 3.4 .. 5.9)
    // Left detail panel: Java / Spring Boot
    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.65,
      y: 3.4,
      w: 5.9,
      h: 2.52,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
    });
    slide.addShape(pres.ShapeType.rect, {
      x: 0.65,
      y: 3.4,
      w: 5.9,
      h: 0.28,
      fill: { color: SLIDE_PALETTE.emerald },
      line: { color: SLIDE_PALETTE.emerald, width: 0 },
    });
    slide.addText('Back-end Principal — Java / Spring Boot', {
      x: 0.8,
      y: 3.4,
      w: 5.6,
      h: 0.28,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 10,
      bold: true,
      color: SLIDE_PALETTE.bg,
      margin: 0,
    });
    slide.addText(
      'Responsabilidade: fornecer a API do sistema, sanitizar entradas e mediar o front-end e a IA.',
      {
        x: 0.8,
        y: 3.74,
        w: 5.6,
        h: 0.34,
        fontFace: FONT_MAIN,
        fontSize: 9,
        color: SLIDE_PALETTE.muted,
        margin: 0,
      }
    );

    const springModules = [
      { title: 'Inicialização (Application)', desc: 'Sobe a aplicação e carrega configs.', x: 0.8, y: 4.14, w: 1.8 },
      { title: 'Controladores (Controllers)', desc: 'Rotas como /api/chat via HTTP.', x: 2.7, y: 4.14, w: 1.8 },
      { title: 'Configuração (CORS)', desc: 'Comunicação segura front ↔ back.', x: 4.6, y: 4.14, w: 1.8 },
      { title: 'Modelos (DTOs)', desc: 'Estruturam entrada e saída do chat.', x: 0.8, y: 5.02, w: 2.72 },
      { title: 'Configurações (YAML)', desc: 'Portas, URLs e parâmetros dos serviços.', x: 3.68, y: 5.02, w: 2.72 },
    ];
    springModules.forEach((m) => {
      slide.addShape(pres.ShapeType.roundRect, {
        x: m.x,
        y: m.y,
        w: m.w,
        h: 0.78,
        rectRadius: 0.06,
        fill: { color: SLIDE_PALETTE.bg },
        line: { color: SLIDE_PALETTE.cardBorder, width: 0.8 },
      });
      slide.addText(m.title, {
        x: m.x + 0.1,
        y: m.y + 0.08,
        w: m.w - 0.2,
        h: 0.24,
        fontFace: FONT_MAIN,
        fontSize: 8.8,
        bold: true,
        color: SLIDE_PALETTE.emerald,
        margin: 0,
      });
      slide.addText(m.desc, {
        x: m.x + 0.1,
        y: m.y + 0.34,
        w: m.w - 0.2,
        h: 0.38,
        fontFace: FONT_MAIN,
        fontSize: 8,
        color: SLIDE_PALETTE.muted,
        margin: 0,
      });
    });

    // Right detail panel: Python / FastAPI
    slide.addShape(pres.ShapeType.roundRect, {
      x: 6.78,
      y: 3.4,
      w: 5.9,
      h: 2.52,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
    });
    slide.addShape(pres.ShapeType.rect, {
      x: 6.78,
      y: 3.4,
      w: 5.9,
      h: 0.28,
      fill: { color: SLIDE_PALETTE.purple },
      line: { color: SLIDE_PALETTE.purple, width: 0 },
    });
    slide.addText('Back-end de IA — Python / FastAPI', {
      x: 6.93,
      y: 3.4,
      w: 5.6,
      h: 0.28,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 10,
      bold: true,
      color: SLIDE_PALETTE.white,
      margin: 0,
    });
    slide.addText(
      'Responsabilidade: processar perguntas, consultar o LLM e devolver respostas educativas.',
      {
        x: 6.93,
        y: 3.74,
        w: 5.6,
        h: 0.34,
        fontFace: FONT_MAIN,
        fontSize: 9,
        color: SLIDE_PALETTE.muted,
        margin: 0,
      }
    );

    const fastApiModules = [
      { title: 'API do Chatbot', desc: 'Recebe mensagens no endpoint /api/chat.', x: 6.93, y: 4.14 },
      { title: 'Integração com IA (Groq)', desc: 'Envia contexto + dúvida para o Llama 3.3.', x: 9.81, y: 4.14 },
      { title: 'Conteúdo Educativo (base)', desc: 'Carrega os 11 temas como base pedagógica.', x: 6.93, y: 5.02 },
      { title: 'Contingência (modo offline)', desc: 'Sem IA disponível, responde via regras locais.', x: 9.81, y: 5.02 },
    ];
    fastApiModules.forEach((m) => {
      slide.addShape(pres.ShapeType.roundRect, {
        x: m.x,
        y: m.y,
        w: 2.72,
        h: 0.78,
        rectRadius: 0.06,
        fill: { color: SLIDE_PALETTE.bg },
        line: { color: SLIDE_PALETTE.cardBorder, width: 0.8 },
      });
      slide.addText(m.title, {
        x: m.x + 0.1,
        y: m.y + 0.08,
        w: 2.52,
        h: 0.24,
        fontFace: FONT_MAIN,
        fontSize: 8.8,
        bold: true,
        color: SLIDE_PALETTE.purple,
        margin: 0,
      });
      slide.addText(m.desc, {
        x: m.x + 0.1,
        y: m.y + 0.34,
        w: 2.52,
        h: 0.38,
        fontFace: FONT_MAIN,
        fontSize: 8,
        color: SLIDE_PALETTE.muted,
        margin: 0,
      });
    });

    // Bottom Fluxo resumido bar (y = 6.06 .. 6.84)
    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.65,
      y: 6.06,
      w: 12.03,
      h: 0.82,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
    });
    slide.addText('Fluxo resumido', {
      x: 0.85,
      y: 6.12,
      w: 2.5,
      h: 0.22,
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: SLIDE_PALETTE.cyan,
      margin: 0,
    });

    const flowSteps = [
      '1. Usuário envia pergunta no Front-end',
      '2. Spring Boot valida e encaminha',
      '3. FastAPI consulta o Groq LLM',
      '4. Sem IA, usa motor offline local',
      '5. Resposta educativa exibida na tela',
    ];
    flowSteps.forEach((step, idx) => {
      slide.addText(step, {
        x: 0.85 + idx * 2.34,
        y: 6.38,
        w: 2.24,
        h: 0.42,
        fontFace: FONT_MAIN,
        fontSize: 8.5,
        color: SLIDE_PALETTE.muted,
        valign: 'middle',
        margin: 0,
      });
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 09 — ARQUITETURA DO FRONT-END DO CYBERTECH
  // ------------------------------------------------------------------
  {
    const def = SLIDES[8];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    // Col 1: Usuário
    addAccentCard(slide, pres, { x: 0.65, y: 1.72, w: 1.7, h: 4.02, accent: 'purple' });
    slide.addText('Usuário', {
      x: 0.78,
      y: 2.2,
      w: 1.44,
      h: 0.36,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 13,
      bold: true,
      color: SLIDE_PALETTE.white,
      margin: 0,
    });
    slide.addText('Acessa a plataforma\npelo navegador\n(PC ou celular)', {
      x: 0.78,
      y: 3.1,
      w: 1.44,
      h: 0.9,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 10,
      color: SLIDE_PALETTE.muted,
      margin: 0,
    });

    // Arrow 1
    slide.addShape(pres.ShapeType.rightArrow, {
      x: 2.45,
      y: 3.55,
      w: 0.4,
      h: 0.22,
      fill: { color: SLIDE_PALETTE.purple },
      line: { color: SLIDE_PALETTE.purple, width: 0 },
    });

    // Col 2: Angular SPA
    slide.addShape(pres.ShapeType.roundRect, {
      x: 2.95,
      y: 1.72,
      w: 3.7,
      h: 4.02,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
    });
    slide.addText('Angular (SPA)', {
      x: 3.1,
      y: 1.84,
      w: 3.4,
      h: 0.32,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 14,
      bold: true,
      color: SLIDE_PALETTE.white,
      margin: 0,
    });
    slide.addText('Single Page Application modular', {
      x: 3.1,
      y: 2.15,
      w: 3.4,
      h: 0.24,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      color: SLIDE_PALETTE.cyan,
      margin: 0,
    });

    const angularFolders = [
      { name: 'app/ — Interface e orquestração', desc: 'Estrutura da aplicação, eventos e rotas.', color: 'purple' as AccentKey },
      { name: 'core/ — Motor e dados pedagógicos', desc: 'Motor gráfico, temas e os 11 conteúdos.', color: 'cyan' as AccentKey },
      { name: 'services/ — Serviços reutilizáveis', desc: 'Comunicação com API, tema e áudio.', color: 'emerald' as AccentKey },
      { name: 'styles.css — Estilização e visual', desc: 'Identidade visual moderna e acessível.', color: 'amber' as AccentKey },
    ];
    angularFolders.forEach((f, idx) => {
      const fy = 2.48 + idx * 0.79;
      slide.addShape(pres.ShapeType.roundRect, {
        x: 3.12,
        y: fy,
        w: 3.36,
        h: 0.7,
        rectRadius: 0.06,
        fill: { color: SLIDE_PALETTE.bg },
        line: { color: SLIDE_PALETTE.cardBorder, width: 0.8 },
      });
      slide.addText(f.name, {
        x: 3.24,
        y: fy + 0.06,
        w: 3.12,
        h: 0.24,
        fontFace: FONT_MAIN,
        fontSize: 9.5,
        bold: true,
        color: accentHex(f.color),
        margin: 0,
      });
      slide.addText(f.desc, {
        x: 3.24,
        y: fy + 0.32,
        w: 3.12,
        h: 0.3,
        fontFace: FONT_MAIN,
        fontSize: 8.5,
        color: SLIDE_PALETTE.muted,
        margin: 0,
      });
    });

    // Arrow 2
    slide.addShape(pres.ShapeType.rightArrow, {
      x: 6.75,
      y: 3.55,
      w: 0.4,
      h: 0.22,
      fill: { color: SLIDE_PALETTE.cyan },
      line: { color: SLIDE_PALETTE.cyan, width: 0 },
    });

    // Col 3: Principais Funcionalidades
    slide.addShape(pres.ShapeType.roundRect, {
      x: 7.25,
      y: 1.72,
      w: 2.7,
      h: 4.02,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
    });
    slide.addShape(pres.ShapeType.roundRect, {
      x: 7.45,
      y: 1.84,
      w: 2.3,
      h: 0.32,
      rectRadius: 0.16,
      fill: { color: SLIDE_PALETTE.pillBg },
      line: { color: SLIDE_PALETTE.cyan, width: 0.9 },
    });
    slide.addText('Principais Funcionalidades', {
      x: 7.45,
      y: 1.84,
      w: 2.3,
      h: 0.32,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: SLIDE_PALETTE.white,
      margin: 0,
    });

    const features = [
      { title: 'Conteúdo Educativo', desc: '11 temas sobre segurança digital' },
      { title: 'Chatbot (CyberBot)', desc: 'Tire dúvidas em linguagem jovem' },
      { title: 'Quiz Prático', desc: '10 questões com explicação imediata' },
      { title: 'FAQ', desc: 'Respostas para perguntas frequentes' },
      { title: 'Canais de Ajuda', desc: 'Apoio oficial e Disque 100' },
    ];
    features.forEach((feat, idx) => {
      const fy = 2.28 + idx * 0.67;
      slide.addShape(pres.ShapeType.roundRect, {
        x: 7.42,
        y: fy,
        w: 2.36,
        h: 0.58,
        rectRadius: 0.06,
        fill: { color: SLIDE_PALETTE.bg },
        line: { color: SLIDE_PALETTE.cardBorder, width: 0.8 },
      });
      slide.addText(feat.title, {
        x: 7.54,
        y: fy + 0.06,
        w: 2.12,
        h: 0.22,
        fontFace: FONT_MAIN,
        fontSize: 9.5,
        bold: true,
        color: SLIDE_PALETTE.white,
        margin: 0,
      });
      slide.addText(feat.desc, {
        x: 7.54,
        y: fy + 0.28,
        w: 2.12,
        h: 0.22,
        fontFace: FONT_MAIN,
        fontSize: 8.2,
        color: SLIDE_PALETTE.muted,
        margin: 0,
      });
    });

    // Arrow 3
    slide.addShape(pres.ShapeType.rightArrow, {
      x: 10.02,
      y: 3.55,
      w: 0.34,
      h: 0.22,
      fill: { color: SLIDE_PALETTE.cyan },
      line: { color: SLIDE_PALETTE.cyan, width: 0 },
    });

    // Col 4: Serviços e Recursos
    slide.addShape(pres.ShapeType.roundRect, {
      x: 10.42,
      y: 1.72,
      w: 2.26,
      h: 4.02,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
    });
    slide.addShape(pres.ShapeType.roundRect, {
      x: 10.56,
      y: 1.84,
      w: 1.98,
      h: 0.32,
      rectRadius: 0.16,
      fill: { color: SLIDE_PALETTE.pillBg },
      line: { color: SLIDE_PALETTE.cyan, width: 0.9 },
    });
    slide.addText('Serviços e Recursos', {
      x: 10.56,
      y: 1.84,
      w: 1.98,
      h: 0.32,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      bold: true,
      color: SLIDE_PALETTE.white,
      margin: 0,
    });

    const services = [
      { name: 'chat.service.ts', desc: 'Envia mensagens para a API do chatbot.', color: 'cyan' as AccentKey },
      { name: 'theme.service.ts', desc: 'Gerencia tema visual (claro, escuro e alerta).', color: 'emerald' as AccentKey },
      { name: 'tactical-audio.service.ts', desc: 'Controla efeitos sonoros opcionais.', color: 'purple' as AccentKey },
    ];
    services.forEach((s, idx) => {
      const sy = 2.34 + idx * 1.1;
      slide.addShape(pres.ShapeType.roundRect, {
        x: 10.56,
        y: sy,
        w: 1.98,
        h: 0.96,
        rectRadius: 0.06,
        fill: { color: SLIDE_PALETTE.bg },
        line: { color: SLIDE_PALETTE.cardBorder, width: 0.8 },
      });
      slide.addText(s.name, {
        x: 10.66,
        y: sy + 0.1,
        w: 1.78,
        h: 0.26,
        fontFace: FONT_MAIN,
        fontSize: 9,
        bold: true,
        color: accentHex(s.color),
        margin: 0,
      });
      slide.addText(s.desc, {
        x: 10.66,
        y: sy + 0.4,
        w: 1.78,
        h: 0.46,
        fontFace: FONT_MAIN,
        fontSize: 8.2,
        color: SLIDE_PALETTE.muted,
        margin: 0,
      });
    });

    // Bottom Resumo strip (y = 5.92 .. 6.86)
    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.65,
      y: 5.92,
      w: 9.55,
      h: 0.94,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
    });
    const summaryItems = [
      'Interface moderna\ne responsiva',
      'Organização modular\n(app, core e services)',
      'Comunicação eficiente\ncom o back-end',
      'Experiência educativa\ne interativa',
    ];
    summaryItems.forEach((item, idx) => {
      slide.addText(item, {
        x: 0.8 + idx * 2.35,
        y: 6.02,
        w: 2.2,
        h: 0.74,
        align: 'center',
        valign: 'middle',
        fontFace: FONT_MAIN,
        fontSize: 9.5,
        bold: true,
        color: SLIDE_PALETTE.white,
        margin: 0,
      });
    });

    addAccentCard(slide, pres, { x: 10.42, y: 5.92, w: 2.26, h: 0.94, accent: 'purple' });
    slide.addText('CyberTech: aprendendo\nsegurança digital de\nforma envolvente!', {
      x: 10.58,
      y: 5.98,
      w: 1.98,
      h: 0.82,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_MAIN,
      fontSize: 9.2,
      bold: true,
      color: SLIDE_PALETTE.white,
      margin: 0,
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 10 — FRONT-END: EXPERIÊNCIA, ACESSIBILIDADE E PRIVACIDADE
  // ------------------------------------------------------------------
  {
    const def = SLIDES[9];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    const gridPositions = [
      { x: 0.65, y: 1.78, w: 5.86, h: 1.54 },
      { x: 6.82, y: 1.78, w: 5.86, h: 1.54 },
      { x: 0.65, y: 3.52, w: 5.86, h: 1.54 },
      { x: 6.82, y: 3.52, w: 5.86, h: 1.54 },
      { x: 0.65, y: 5.26, w: 12.03, h: 1.5 },
    ];

    SLIDE_10_POINTS.forEach((pt, idx) => {
      const pos = gridPositions[idx];
      addAccentCard(slide, pres, {
        x: pos.x,
        y: pos.y,
        w: pos.w,
        h: pos.h,
        accent: pt.accent,
      });

      // Number badge pill
      slide.addShape(pres.ShapeType.roundRect, {
        x: pos.x + 0.26,
        y: pos.y + 0.22,
        w: 0.62,
        h: 0.34,
        rectRadius: 0.17,
        fill: { color: SLIDE_PALETTE.pillBg },
        line: { color: accentHex(pt.accent), width: 1 },
      });
      slide.addText(pt.num, {
        x: pos.x + 0.26,
        y: pos.y + 0.22,
        w: 0.62,
        h: 0.34,
        align: 'center',
        valign: 'middle',
        fontFace: FONT_MAIN,
        fontSize: 10,
        bold: true,
        color: accentHex(pt.accent),
        margin: 0,
      });

      slide.addText(pt.title, {
        x: pos.x + 1.02,
        y: pos.y + 0.2,
        w: pos.w - 1.25,
        h: 0.38,
        fontFace: FONT_MAIN,
        fontSize: 14,
        bold: true,
        color: SLIDE_PALETTE.white,
        margin: 0,
      });

      slide.addText(pt.text, {
        x: pos.x + 0.28,
        y: pos.y + 0.68,
        w: pos.w - 0.54,
        h: pos.h - 0.8,
        fontFace: FONT_MAIN,
        fontSize: 11,
        color: SLIDE_PALETTE.muted,
        lineSpacingMultiple: 1.32,
        valign: 'top',
        margin: 0,
      });
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 11 — TELAS REAIS DA PLATAFORMA CYBERTECH
  // ------------------------------------------------------------------
  {
    const def = SLIDES[10];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    const cardW = 5.86;
    const cardH = 2.42;
    const coords = [
      { x: 0.65, y: 1.76 },
      { x: 6.82, y: 1.76 },
      { x: 0.65, y: 4.38 },
      { x: 6.82, y: 4.38 },
    ];

    SLIDE_11_MODULES.forEach((mod, idx) => {
      const { x, y } = coords[idx];
      addAccentCard(slide, pres, {
        x,
        y,
        w: cardW,
        h: cardH,
        accent: mod.accent,
      });

      // Left clean empty placeholder for the user's updated screenshot
      addImagePlaceholderBox(slide, pres, {
        x: x + 0.22,
        y: y + 0.22,
        w: 2.58,
        h: cardH - 0.44,
        label: mod.placeholder,
      });

      // Right elaborated module cues (not copying old screenshot content)
      slide.addText(mod.title, {
        x: x + 2.96,
        y: y + 0.24,
        w: 2.72,
        h: 0.34,
        fontFace: FONT_MAIN,
        fontSize: 13.5,
        bold: true,
        color: accentHex(mod.accent),
        margin: 0,
      });

      slide.addText(mod.description, {
        x: x + 2.96,
        y: y + 0.62,
        w: 2.72,
        h: 0.72,
        fontFace: FONT_MAIN,
        fontSize: 10.2,
        color: SLIDE_PALETTE.white,
        lineSpacingMultiple: 1.25,
        valign: 'top',
        margin: 0,
      });

      slide.addText(
        mod.bullets.map((b) => ({
          text: `• ${b}`,
          options: { breakLine: true },
        })),
        {
          x: x + 2.96,
          y: y + 1.38,
          w: 2.72,
          h: 0.88,
          fontFace: FONT_MAIN,
          fontSize: 9.5,
          color: SLIDE_PALETTE.muted,
          lineSpacingMultiple: 1.25,
          valign: 'top',
          margin: 0,
        }
      );
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 12 — CYBERBOT (PARTE 1 DE 2): ASSISTENTE IA & INTEGRAÇÃO
  // ------------------------------------------------------------------
  {
    const def = SLIDES[11];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    // Left large frame for user's updated CyberBot screenshot
    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.65,
      y: 1.76,
      w: 6.25,
      h: 5.02,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
    });
    addImagePlaceholderBox(slide, pres, {
      x: 0.88,
      y: 1.98,
      w: 5.79,
      h: 3.92,
      label: 'Inserir captura atualizada: Tela principal do CyberBot',
    });
    slide.addText(
      'Espaço reservado para o print atualizado do CyberBot (entrada de dúvidas, atalhos e respostas educativas).',
      {
        x: 0.88,
        y: 6.02,
        w: 5.79,
        h: 0.6,
        fontFace: FONT_MAIN,
        fontSize: 10,
        color: SLIDE_PALETTE.muted,
        valign: 'middle',
        margin: 0,
      }
    );

    // Right 3 elaborated cards
    SLIDE_12_CARDS.forEach((card, idx) => {
      const cy = 1.76 + idx * 1.72;
      addAccentCard(slide, pres, {
        x: 7.18,
        y: cy,
        w: 5.5,
        h: 1.56,
        accent: card.accent,
      });

      slide.addText(card.title, {
        x: 7.42,
        y: cy + 0.18,
        w: 5.05,
        h: 0.34,
        fontFace: FONT_MAIN,
        fontSize: 13.5,
        bold: true,
        color: accentHex(card.accent),
        margin: 0,
      });

      slide.addText(card.text, {
        x: 7.42,
        y: cy + 0.56,
        w: 5.05,
        h: 0.86,
        fontFace: FONT_MAIN,
        fontSize: 10.8,
        color: SLIDE_PALETTE.muted,
        lineSpacingMultiple: 1.3,
        valign: 'top',
        margin: 0,
      });
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 13 — CYBERBOT (PARTE 2 DE 2): OFFLINE, PRIVACIDADE & PROTEÇÃO
  // ------------------------------------------------------------------
  {
    const def = SLIDES[12];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    // Left large frame for user's complementary CyberBot screenshot
    slide.addShape(pres.ShapeType.roundRect, {
      x: 0.65,
      y: 1.76,
      w: 6.25,
      h: 5.02,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
    });
    addImagePlaceholderBox(slide, pres, {
      x: 0.88,
      y: 1.98,
      w: 5.79,
      h: 3.92,
      label: 'Inserir captura atualizada: Resposta, Modo Offline ou Proteção LGPD',
    });
    slide.addText(
      'Espaço reservado para print complementar do CyberBot (exemplo de orientação segura, alerta de privacidade ou modo offline).',
      {
        x: 0.88,
        y: 6.02,
        w: 5.79,
        h: 0.6,
        fontFace: FONT_MAIN,
        fontSize: 10,
        color: SLIDE_PALETTE.muted,
        valign: 'middle',
        margin: 0,
      }
    );

    // Right 3 elaborated cards
    SLIDE_13_CARDS.forEach((card, idx) => {
      const cy = 1.76 + idx * 1.72;
      addAccentCard(slide, pres, {
        x: 7.18,
        y: cy,
        w: 5.5,
        h: 1.56,
        accent: card.accent,
      });

      slide.addText(card.title, {
        x: 7.42,
        y: cy + 0.18,
        w: 5.05,
        h: 0.34,
        fontFace: FONT_MAIN,
        fontSize: 13.5,
        bold: true,
        color: accentHex(card.accent),
        margin: 0,
      });

      slide.addText(card.text, {
        x: 7.42,
        y: cy + 0.56,
        w: 5.05,
        h: 0.86,
        fontFace: FONT_MAIN,
        fontSize: 10.8,
        color: SLIDE_PALETTE.muted,
        lineSpacingMultiple: 1.3,
        valign: 'top',
        margin: 0,
      });
    });
  }

  // ------------------------------------------------------------------
  // SLIDE 14 — AGRADECIMENTO (PRESERVAÇÃO INTEGRAL DA PÁGINA 13 ORIGINAL)
  // ------------------------------------------------------------------
  {
    const def = SLIDES[13];
    const slide = pres.addSlide();
    addDecorations(slide, pres, def, 'tr-only');
    addStandardChrome(slide, pres, def);

    // Left card: Agradecimentos + Equipe (exact copy)
    addAccentCard(slide, pres, {
      x: 0.65,
      y: 1.82,
      w: 7.32,
      h: 4.92,
      accent: 'cyan',
    });

    slide.addText(SLIDE_14_DATA.thanksHeading, {
      x: 0.98,
      y: 2.08,
      w: 6.72,
      h: 0.72,
      fontFace: FONT_MAIN,
      fontSize: 14,
      bold: true,
      color: SLIDE_PALETTE.white,
      lineSpacingMultiple: 1.25,
      margin: 0,
    });

    slide.addText(SLIDE_14_DATA.teamLabel, {
      x: 0.98,
      y: 2.94,
      w: 6.72,
      h: 0.28,
      fontFace: FONT_MAIN,
      fontSize: 10,
      bold: true,
      color: SLIDE_PALETTE.cyan,
      charSpacing: 1.0,
      margin: 0,
    });

    slide.addText(
      SLIDE_14_DATA.membersCol1.map((name) => ({
        text: `• ${name}`,
        options: { breakLine: true },
      })),
      {
        x: 0.98,
        y: 3.45,
        w: 3.25,
        h: 2.3,
        fontFace: FONT_MAIN,
        fontSize: 11.5,
        color: SLIDE_PALETTE.muted,
        lineSpacingMultiple: 1.65,
        valign: 'top',
        margin: 0,
      }
    );

    slide.addText(
      SLIDE_14_DATA.membersCol2.map((name) => ({
        text: `• ${name}`,
        options: { breakLine: true },
      })),
      {
        x: 4.35,
        y: 3.45,
        w: 3.35,
        h: 2.3,
        fontFace: FONT_MAIN,
        fontSize: 11.5,
        color: SLIDE_PALETTE.muted,
        lineSpacingMultiple: 1.65,
        valign: 'top',
        margin: 0,
      }
    );

    slide.addText(SLIDE_14_DATA.footerTag, {
      x: 0.98,
      y: 6.18,
      w: 6.72,
      h: 0.3,
      fontFace: FONT_MAIN,
      fontSize: 11,
      bold: true,
      color: SLIDE_PALETTE.emerald,
      margin: 0,
    });

    // Right card: ACESSE A HOSPEDAGEM + QR Code
    slide.addShape(pres.ShapeType.roundRect, {
      x: 8.26,
      y: 1.82,
      w: 4.42,
      h: 4.92,
      rectRadius: 0.08,
      fill: { color: SLIDE_PALETTE.card },
      line: { color: SLIDE_PALETTE.cardBorder, width: 1 },
    });

    slide.addText(SLIDE_14_DATA.qrTitle, {
      x: 8.46,
      y: 2.08,
      w: 4.02,
      h: 0.3,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 11,
      bold: true,
      color: SLIDE_PALETTE.cyan,
      charSpacing: 0.8,
      margin: 0,
    });

    // Dashed cyan border frame around QR code
    slide.addShape(pres.ShapeType.roundRect, {
      x: 8.83,
      y: 2.54,
      w: 3.28,
      h: 3.28,
      rectRadius: 0.1,
      fill: { color: 'FFFFFF' },
      line: { color: SLIDE_PALETTE.cyan, width: 2, dashType: 'dash' },
    });

    if (options.qrImageData) {
      slide.addImage({
        data: options.qrImageData,
        x: 8.91,
        y: 2.62,
        w: 3.12,
        h: 3.12,
      });
    } else if (options.qrImagePath) {
      slide.addImage({
        path: options.qrImagePath,
        x: 8.91,
        y: 2.62,
        w: 3.12,
        h: 3.12,
      });
    }

    slide.addText(SLIDE_14_DATA.qrCaption, {
      x: 8.46,
      y: 6.08,
      w: 4.02,
      h: 0.32,
      align: 'center',
      fontFace: FONT_MAIN,
      fontSize: 10,
      color: SLIDE_PALETTE.subtle,
      margin: 0,
    });
  }

  const output = await pres.write({ outputType: 'arraybuffer' });
  return output as ArrayBuffer;
}
