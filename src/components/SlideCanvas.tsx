import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ACCENT_HEX,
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
} from '../slides/deckData';
import { SLIDE_IMAGES } from '../slides/slideImages';
import {
  ImagePlus,
  ShieldCheck,
  Lock,
  Brain,
  Code2,
  Server,
  Bot,
  Layers,
  ArrowRight,
  Monitor,
  Palette,
  Volume2,
  User,
} from 'lucide-react';

interface SlideCanvasProps {
  slide: SlideDefinition;
  direction?: 1 | -1;
  fullscreen?: boolean;
}

const SLIDE_TRANSITION = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1] as const,
};

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 96 : -96,
    opacity: 0,
    scale: 0.975,
    filter: 'blur(4px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: SLIDE_TRANSITION,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -96 : 96,
    opacity: 0,
    scale: 0.975,
    filter: 'blur(4px)',
    transition: {
      duration: 0.36,
      ease: [0.4, 0, 1, 1] as const,
    },
  }),
};

function AccentBar({ accent }: { accent: AccentKey }) {
  return (
    <span
      aria-hidden="true"
      className="absolute left-0 top-2 bottom-2 w-[5px] rounded-r-sm"
      style={{ backgroundColor: ACCENT_HEX[accent] }}
    />
  );
}

function ImagePlaceholderFrame({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#264166] bg-[#0D1729] text-center ${
        compact ? 'px-3 py-4' : 'px-6 py-8'
      } h-full w-full`}
    >
      <ImagePlus className={compact ? 'w-6 h-6 text-[#00C2E0]/70' : 'w-9 h-9 text-[#00C2E0]/70'} />
      <span className={`${compact ? 'text-[13px]' : 'text-[15px]'} text-[#8FA1B5] font-medium leading-snug max-w-[85%]`}>
        {label}
      </span>
    </div>
  );
}

/**
 * Exibe a imagem configurada em src/slides/slideImages.ts ou a moldura tracejada
 * caso o caminho ainda esteja vazio ou o arquivo não seja encontrado.
 */
function SlideImageSlot({
  imageSrc,
  placeholderLabel,
  compact = false,
}: {
  imageSrc: string;
  placeholderLabel: string;
  compact?: boolean;
}) {
  const [hasLoadError, setHasLoadError] = useState(false);
  const trimmedSrc = imageSrc.trim();

  useEffect(() => {
    setHasLoadError(false);
  }, [trimmedSrc]);

  if (!trimmedSrc || hasLoadError) {
    return <ImagePlaceholderFrame label={placeholderLabel} compact={compact} />;
  }

  return (
    <div className="h-full w-full rounded-lg border border-[#1E3250] bg-[#040810] overflow-hidden flex items-center justify-center">
      <img
        src={trimmedSrc}
        alt={placeholderLabel}
        onError={() => setHasLoadError(true)}
        className="w-full h-full object-contain block"
      />
    </div>
  );
}

function SlideChrome({
  slide,
  children,
}: {
  slide: SlideDefinition;
  children: React.ReactNode;
}) {
  return (
    <div className="relative w-[1280px] h-[720px] bg-[#060B14] text-[#F8FAFC] overflow-hidden select-none">
      {/* Subtle decorative corner circle matching original CyberTech slides */}
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[#0A1826] border border-[#132B40]"
      />
      {slide.number === 2 && (
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-16 w-60 h-60 rounded-full bg-[#0A1826] border border-[#132B40]"
        />
      )}
      {slide.number === 3 && (
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-16 w-64 h-64 rounded-full bg-[#0A1826] border border-[#132B40]"
        />
      )}

      <div className="relative z-10 flex flex-col h-full px-[62px] pt-[34px] pb-[26px]">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center px-5 h-[28px] rounded-full bg-[#09182D] border border-[#00C2E0]/80 text-[#00C2E0] text-[12px] font-bold tracking-[0.06em]">
            {slide.pill}
          </div>
          <span className="text-[12px] tracking-[0.14em] text-[#8FA1B5] font-medium">
            CYBERTECH
          </span>
        </div>

        <h2 className="mt-2.5 text-[30px] font-bold tracking-tight text-[#F8FAFC] leading-tight">
          {slide.title}
        </h2>
        <p className="mt-0.5 text-[14.5px] text-[#CBD5E1] leading-snug">
          {slide.subtitle}
        </p>

        <div className="mt-3 h-[1.5px] w-full bg-[#00C2E0]" />

        {/* Body */}
        <div className="flex-1 min-h-0 pt-4 pb-3">{children}</div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-[12px] text-[#8FA1B5]">Cultura Digital na Escola</span>
          <span className="text-[12px] font-bold text-[#00C2E0] tabular-nums">
            {slide.pageLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

function SlideContent({ slide }: { slide: SlideDefinition }) {
  if (slide.layout === 'cover') {
    return (
      <div className="relative w-[1280px] h-[720px] bg-[#060B14] text-[#F8FAFC] overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-[#0A1826] border border-[#132B40]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-[#0A1826] border border-[#132B40]"
        />

        <div className="relative z-10 flex flex-col justify-between h-full px-[64px] py-[34px]">
          <div className="w-full h-[42px] rounded-full bg-[#09182D] border border-[#00C2E0] flex items-center justify-center text-[#00C2E0] text-[14px] font-bold">
            CyberTech
          </div>

          <div className="flex flex-col items-center text-center my-auto px-12">
            <h2 className="text-[64px] font-extrabold tracking-tight leading-[1.1] text-[#F8FAFC]">
              CULTURA DIGITAL
              <br />
              NAS ESCOLAS
            </h2>
            <p className="mt-10 text-[24px] font-bold text-[#00C2E0] leading-snug max-w-[820px]">
              Segurança Digital, Proteção de Dados e Uso Adequado de Inteligência Artificial
            </p>
          </div>

          <div className="flex items-end justify-between">
            <div className="text-[13px] text-[#8FA1B5] leading-relaxed">
              <div>Uninassau Olinda • Sistemas de Informação (2026)</div>
              <div>Intervenção com estudantes no Sesc Casa Amarela</div>
            </div>
            <span className="text-[12px] font-bold text-[#00C2E0] tabular-nums">
              {slide.pageLabel}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (slide.layout === 'dual-image-intro') {
    const isSlide2 = slide.number === 2;
    const cols = isSlide2 ? SLIDE_2_COLUMNS : SLIDE_3_COLUMNS;
    const imageSources = isSlide2
      ? [SLIDE_IMAGES.slide02_modoClaro, SLIDE_IMAGES.slide02_modoEscuro]
      : [SLIDE_IMAGES.slide03_contrasteAlerta, SLIDE_IMAGES.slide03_navegacaoAcessivel];

    return (
      <SlideChrome slide={slide}>
        <div className="grid grid-cols-2 gap-8 h-full">
          {cols.map((col, idx) => (
            <div key={col.header} className="flex flex-col h-full">
              <div className="text-center text-[20px] font-bold text-[#F8FAFC] mb-2.5">
                {col.header}
              </div>
              <div className="flex-1 min-h-0">
                <SlideImageSlot
                  imageSrc={imageSources[idx]}
                  placeholderLabel={col.placeholder}
                />
              </div>
              <div className="relative mt-3.5 rounded-lg border border-[#1E3250] bg-[#0D1729] px-5 py-3.5">
                <AccentBar accent={col.accent} />
                <ul className="space-y-1.5 text-[13.5px] text-[#CBD5E1]">
                  {col.cues.map((c) => (
                    <li key={c}>• {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </SlideChrome>
    );
  }

  if (slide.layout === 'three-pillars') {
    const icons = [ShieldCheck, Lock, Brain];
    return (
      <SlideChrome slide={slide}>
        <div className="grid grid-cols-3 gap-7 h-full">
          {SLIDE_4_PILLARS.map((pillar, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={pillar.title}
                className="relative rounded-xl border border-[#1E3250] bg-[#0D1729] p-6 flex flex-col justify-between"
              >
                <AccentBar accent={pillar.accent} />
                <div>
                  <div
                    className="w-12 h-12 rounded-xl bg-[#09182D] border flex items-center justify-center"
                    style={{ borderColor: ACCENT_HEX[pillar.accent] }}
                  >
                    <Icon className="w-6 h-6" style={{ color: ACCENT_HEX[pillar.accent] }} />
                  </div>
                  <h3
                    className="mt-5 text-[20px] font-bold"
                    style={{ color: ACCENT_HEX[pillar.accent] }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[15px] text-[#F8FAFC] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#1E3250] space-y-1.5 text-[13.5px] text-[#CBD5E1]">
                  {pillar.cues.map((c) => (
                    <div key={c}>• {c}</div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </SlideChrome>
    );
  }

  if (slide.layout === 'context-metrics') {
    return (
      <SlideChrome slide={slide}>
        <div className="flex flex-col h-full gap-5">
          <div className="grid grid-cols-3 gap-7 flex-1">
            {SLIDE_5_METRICS.map((m) => (
              <div
                key={m.label}
                className="relative rounded-xl border border-[#1E3250] bg-[#0D1729] p-7 flex flex-col justify-start"
              >
                <AccentBar accent={m.accent} />
                <div
                  className="text-[44px] font-extrabold leading-none tabular-nums"
                  style={{ color: ACCENT_HEX[m.accent] }}
                >
                  {m.value}
                </div>
                <div className="mt-4 text-[18px] font-bold text-[#F8FAFC]">{m.label}</div>
                <p className="mt-3 text-[14.5px] text-[#CBD5E1] leading-relaxed whitespace-pre-line">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
          <div className="relative rounded-xl border border-[#1E3250] bg-[#0D1729] px-7 py-5">
            <AccentBar accent="purple" />
            <p className="text-[15px] text-[#CBD5E1] leading-relaxed">{SLIDE_5_BOTTOM}</p>
          </div>
        </div>
      </SlideChrome>
    );
  }

  if (slide.layout === 'platform-overview') {
    return (
      <SlideChrome slide={slide}>
        <div className="grid grid-cols-2 grid-rows-2 gap-6 h-full">
          {SLIDE_6_CARDS.map((card) => (
            <div
              key={card.title}
              className="relative rounded-xl border border-[#1E3250] bg-[#0D1729] p-6 flex flex-col justify-between"
            >
              <AccentBar accent={card.accent} />
              <div>
                <h3
                  className="text-[19px] font-bold"
                  style={{ color: ACCENT_HEX[card.accent] }}
                >
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] text-[#F8FAFC] leading-relaxed">{card.text}</p>
              </div>
              <div className="text-[13px] font-semibold text-[#8FA1B5]">{card.cue}</div>
            </div>
          ))}
        </div>
      </SlideChrome>
    );
  }

  if (slide.layout === 'technologies') {
    const icons = [Code2, Server, Bot, Layers];
    return (
      <SlideChrome slide={slide}>
        <div className="grid grid-cols-4 gap-5 h-full">
          {SLIDE_7_STACK.map((col, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={col.category}
                className="relative rounded-xl border border-[#1E3250] bg-[#0D1729] p-5 flex flex-col"
              >
                <AccentBar accent={col.accent} />
                <div
                  className="w-11 h-11 rounded-xl bg-[#09182D] border flex items-center justify-center"
                  style={{ borderColor: ACCENT_HEX[col.accent] }}
                >
                  <Icon className="w-5 h-5" style={{ color: ACCENT_HEX[col.accent] }} />
                </div>
                <h3
                  className="mt-4 text-[19px] font-bold"
                  style={{ color: ACCENT_HEX[col.accent] }}
                >
                  {col.category}
                </h3>
                <div className="mt-5 space-y-4">
                  {col.items.map((item) => (
                    <div key={item.name}>
                      <div className="text-[14px] font-bold text-[#F8FAFC]">• {item.name}</div>
                      <div className="pl-3 text-[12.5px] text-[#CBD5E1]">{item.role}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </SlideChrome>
    );
  }

  if (slide.layout === 'backend-arch') {
    return (
      <SlideChrome slide={slide}>
        <div className="flex flex-col gap-3 h-full">
          {/* Top diagram row */}
          <div className="grid grid-cols-[170px_78px_1fr_84px_1fr_168px] items-stretch gap-2 h-[150px]">
            <div className="relative rounded-lg border border-[#1E3250] bg-[#0D1729] p-3 flex flex-col items-center justify-center text-center">
              <AccentBar accent="cyan" />
              <Monitor className="w-6 h-6 text-[#00C2E0] mb-1.5" />
              <div className="text-[14px] font-bold text-[#F8FAFC]">Front-end</div>
              <div className="text-[12px] text-[#CBD5E1]">(Angular)</div>
              <div className="mt-1 text-[11px] text-[#8FA1B5]">Navegador</div>
            </div>

            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold text-[#00C2E0] font-mono">POST /api/chat</span>
              <ArrowRight className="w-6 h-6 text-[#00C2E0] my-1" />
              <span className="text-[9.5px] text-[#8FA1B5] font-mono">{'{message}'}</span>
            </div>

            <div className="rounded-lg border border-[#10B981] bg-[#0D1729] overflow-hidden flex flex-col">
              <div className="bg-[#10B981] text-[#060B14] text-[11.5px] font-bold text-center py-1">
                Back-end Principal — Java / Spring Boot
              </div>
              <div className="p-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[13.5px] font-bold text-[#F8FAFC]">API de Integração</div>
                  <div className="text-[11px] text-[#CBD5E1] leading-snug mt-0.5">
                    Recebe requisições, valida rotas e encaminha mensagens à IA.
                  </div>
                </div>
                <div className="self-center px-3 py-0.5 rounded-full border border-[#10B981] text-[#10B981] text-[11px] font-bold">
                  Porta: 8080
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold text-[#A855F7]">HTTP / WebClient</span>
              <ArrowRight className="w-6 h-6 text-[#A855F7] my-1" />
              <span className="text-[9.5px] text-[#8FA1B5]">Encaminha</span>
            </div>

            <div className="rounded-lg border border-[#A855F7] bg-[#0D1729] overflow-hidden flex flex-col">
              <div className="bg-[#A855F7] text-[#F8FAFC] text-[11.5px] font-bold text-center py-1">
                Serviço de IA — Python / FastAPI
              </div>
              <div className="p-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[13.5px] font-bold text-[#F8FAFC]">Processamento Inteligente</div>
                  <div className="text-[11px] text-[#CBD5E1] leading-snug mt-0.5">
                    Consulta Groq LLM com base educativa ou fallback offline.
                  </div>
                </div>
                <div className="self-center px-3 py-0.5 rounded-full border border-[#A855F7] text-[#A855F7] text-[11px] font-bold">
                  Porta interna: 8000
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex-1 rounded-lg border border-[#F59E0B] bg-[#0D1729] p-2">
                <div className="text-[12px] font-bold text-[#F59E0B]">Groq / LLM</div>
                <div className="text-[10.5px] text-[#CBD5E1]">Gera respostas educativas.</div>
              </div>
              <div className="flex-1 rounded-lg border border-[#10B981] bg-[#0D1729] p-2">
                <div className="text-[12px] font-bold text-[#10B981]">Base Educativa</div>
                <div className="text-[10.5px] text-[#CBD5E1]">Contingência local offline.</div>
              </div>
            </div>
          </div>

          {/* Middle two panels */}
          <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
            <div className="rounded-lg border border-[#1E3250] bg-[#0D1729] overflow-hidden flex flex-col">
              <div className="bg-[#10B981] text-[#060B14] text-[12.5px] font-bold text-center py-1">
                Back-end Principal — Java / Spring Boot
              </div>
              <div className="p-3 flex-1 flex flex-col gap-2">
                <p className="text-[11.5px] text-[#CBD5E1]">
                  <span className="font-bold text-[#10B981]">Responsabilidade:</span> fornecer a API do sistema, sanitizar requisições e mediar front-end ↔ IA.
                </p>
                <div className="grid grid-cols-3 gap-2 flex-1">
                  {[
                    ['Inicialização (Application)', 'Sobe a aplicação e configs.'],
                    ['Controladores (Controllers)', 'Rotas /api/chat via HTTP.'],
                    ['Configuração (CORS)', 'Comunicação segura front ↔ back.'],
                  ].map(([t, d]) => (
                    <div key={t} className="rounded border border-[#1E3250] bg-[#060B14] p-2">
                      <div className="text-[11px] font-bold text-[#10B981]">{t}</div>
                      <div className="text-[10.5px] text-[#CBD5E1] mt-1">{d}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2 flex-1">
                  {[
                    ['Modelos (DTOs)', 'Estruturam dados de entrada e saída do chat.'],
                    ['Configurações (application.yaml)', 'Portas, URLs e parâmetros dos serviços.'],
                  ].map(([t, d]) => (
                    <div key={t} className="rounded border border-[#1E3250] bg-[#060B14] p-2">
                      <div className="text-[11px] font-bold text-[#10B981]">{t}</div>
                      <div className="text-[10.5px] text-[#CBD5E1] mt-1">{d}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[#1E3250] bg-[#0D1729] overflow-hidden flex flex-col">
              <div className="bg-[#A855F7] text-[#F8FAFC] text-[12.5px] font-bold text-center py-1">
                Back-end de IA — Python / FastAPI
              </div>
              <div className="p-3 flex-1 flex flex-col gap-2">
                <p className="text-[11.5px] text-[#CBD5E1]">
                  <span className="font-bold text-[#A855F7]">Responsabilidade:</span> processar perguntas, consultar o modelo de linguagem e responder com base educativa.
                </p>
                <div className="grid grid-cols-2 gap-2 flex-1">
                  {[
                    ['API do Chatbot', 'Recebe perguntas e retorna respostas via /api/chat.'],
                    ['Integração com IA (Groq)', 'Envia contexto pedagógico e dúvida para o LLM.'],
                    ['Conteúdo Educativo (base)', 'Carrega os 11 temas do CyberTech como contexto.'],
                    ['Contingência (modo offline)', 'Sem IA disponível, retorna respostas por palavras-chave.'],
                  ].map(([t, d]) => (
                    <div key={t} className="rounded border border-[#1E3250] bg-[#060B14] p-2">
                      <div className="text-[11px] font-bold text-[#A855F7]">{t}</div>
                      <div className="text-[10.5px] text-[#CBD5E1] mt-1">{d}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Flow strip */}
          <div className="rounded-lg border border-[#1E3250] bg-[#0D1729] px-4 py-2.5">
            <div className="text-[11.5px] font-bold text-[#00C2E0] mb-1">Fluxo resumido</div>
            <div className="grid grid-cols-5 gap-3 text-[11px] text-[#CBD5E1]">
              <div><strong className="text-[#00C2E0]">1.</strong> Usuário envia pergunta pelo front-end.</div>
              <div><strong className="text-[#10B981]">2.</strong> Spring Boot valida e encaminha à IA.</div>
              <div><strong className="text-[#A855F7]">3.</strong> FastAPI gera resposta com Groq.</div>
              <div><strong className="text-[#F59E0B]">4.</strong> Sem IA, usa respostas locais offline.</div>
              <div><strong className="text-[#00C2E0]">5.</strong> Resposta volta e é exibida na tela.</div>
            </div>
          </div>
        </div>
      </SlideChrome>
    );
  }

  if (slide.layout === 'frontend-arch') {
    return (
      <SlideChrome slide={slide}>
        <div className="flex flex-col gap-3.5 h-full">
          <div className="grid grid-cols-[165px_32px_1fr_32px_270px_32px_235px] items-stretch gap-2 flex-1 min-h-0">
            {/* Usuário */}
            <div className="relative rounded-xl border border-[#1E3250] bg-[#0D1729] p-4 flex flex-col items-center justify-center text-center">
              <AccentBar accent="purple" />
              <User className="w-8 h-8 text-[#A855F7] mb-2" />
              <div className="text-[16px] font-bold text-[#F8FAFC]">Usuário</div>
              <div className="mt-2 text-[12px] text-[#CBD5E1]">Acessa a plataforma pelo navegador</div>
            </div>

            <div className="flex items-center justify-center">
              <ArrowRight className="w-5 h-5 text-[#A855F7]" />
            </div>

            {/* Angular SPA */}
            <div className="rounded-xl border border-[#1E3250] bg-[#0D1729] p-4 flex flex-col">
              <div className="text-center text-[18px] font-bold text-[#F8FAFC]">Angular</div>
              <div className="text-center text-[12px] text-[#00C2E0] mb-3">
                Aplicação SPA (Single Page Application)
              </div>
              <div className="space-y-2.5 flex-1">
                {[
                  ['app/ — Interface e orquestração', 'Estrutura da aplicação, eventos e rotas.', '#A855F7'],
                  ['core/ — Motor e dados pedagógicos', 'Motor gráfico, temas e os 11 conteúdos.', '#00C2E0'],
                  ['services/ — Serviços reutilizáveis', 'Comunicação com API, tema e efeitos sonoros.', '#10B981'],
                  ['styles.css — Estilização e visual', 'Define o visual moderno e acessível.', '#F59E0B'],
                ].map(([t, d, color]) => (
                  <div key={t} className="rounded-lg border border-[#1E3250] bg-[#060B14] px-3 py-2">
                    <div className="text-[12.5px] font-bold" style={{ color }}>
                      {t}
                    </div>
                    <div className="text-[11.5px] text-[#CBD5E1]">{d}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center">
              <ArrowRight className="w-5 h-5 text-[#00C2E0]" />
            </div>

            {/* Funcionalidades */}
            <div className="rounded-xl border border-[#1E3250] bg-[#0D1729] p-3.5 flex flex-col">
              <div className="mx-auto px-4 py-1 rounded-full bg-[#09182D] border border-[#00C2E0] text-[12px] font-bold text-[#F8FAFC] mb-2.5">
                Principais Funcionalidades
              </div>
              <div className="space-y-2 flex-1">
                {[
                  ['Conteúdo Educativo', '11 temas sobre segurança digital'],
                  ['Chatbot', 'Tire dúvidas com o CyberBot'],
                  ['Quiz Prático', 'Teste seus conhecimentos (10 questões)'],
                  ['FAQ', 'Respostas para perguntas frequentes'],
                  ['Canais de Ajuda', 'Apoio oficial e Disque 100'],
                ].map(([t, d]) => (
                  <div key={t} className="rounded-lg border border-[#1E3250] bg-[#060B14] px-3 py-1.5">
                    <div className="text-[12.5px] font-bold text-[#F8FAFC]">{t}</div>
                    <div className="text-[11px] text-[#CBD5E1]">{d}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center">
              <ArrowRight className="w-5 h-5 text-[#00C2E0]" />
            </div>

            {/* Serviços */}
            <div className="rounded-xl border border-[#1E3250] bg-[#0D1729] p-3.5 flex flex-col">
              <div className="mx-auto px-4 py-1 rounded-full bg-[#09182D] border border-[#00C2E0] text-[12px] font-bold text-[#F8FAFC] mb-3">
                Serviços e Recursos
              </div>
              <div className="space-y-3 flex-1">
                {[
                  ['chat.service.ts', 'Envia mensagens para a API do chatbot.', '#00C2E0'],
                  ['theme.service.ts', 'Gerencia tema visual (claro, escuro, alerta).', '#10B981'],
                  ['tactical-audio.service.ts', 'Controla efeitos sonoros opcionais.', '#A855F7'],
                ].map(([t, d, color]) => (
                  <div key={t} className="rounded-lg border border-[#1E3250] bg-[#060B14] p-3">
                    <div className="text-[12px] font-bold font-mono" style={{ color }}>
                      {t}
                    </div>
                    <div className="text-[11px] text-[#CBD5E1] mt-1">{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Resumo */}
          <div className="grid grid-cols-[1fr_235px] gap-4 h-[86px]">
            <div className="rounded-xl border border-[#1E3250] bg-[#0D1729] grid grid-cols-4 items-center text-center px-4 gap-3">
              {[
                'Interface moderna e responsiva',
                'Organização modular (app, core e services)',
                'Comunicação eficiente com o back-end',
                'Experiência educativa e interativa',
              ].map((txt) => (
                <div key={txt} className="text-[12.5px] font-bold text-[#F8FAFC] leading-snug">
                  {txt}
                </div>
              ))}
            </div>
            <div className="relative rounded-xl border border-[#1E3250] bg-[#0D1729] flex items-center justify-center text-center px-4">
              <AccentBar accent="purple" />
              <div className="text-[12.5px] font-bold text-[#F8FAFC] leading-snug">
                CyberTech: aprendendo segurança digital de forma envolvente!
              </div>
            </div>
          </div>
        </div>
      </SlideChrome>
    );
  }

  if (slide.layout === 'frontend-experience') {
    const icons = [Monitor, Palette, Volume2, Layers, ShieldCheck];
    return (
      <SlideChrome slide={slide}>
        <div className="grid grid-cols-2 gap-4 h-full">
          {SLIDE_10_POINTS.map((pt, idx) => {
            const Icon = icons[idx];
            const isFull = idx === 4;
            return (
              <div
                key={pt.num}
                className={`relative rounded-xl border border-[#1E3250] bg-[#0D1729] px-6 py-4 flex flex-col justify-center ${
                  isFull ? 'col-span-2' : ''
                }`}
              >
                <AccentBar accent={pt.accent} />
                <div className="flex items-center gap-3">
                  <span
                    className="px-3 py-0.5 rounded-full bg-[#09182D] border text-[12px] font-bold tabular-nums"
                    style={{
                      borderColor: ACCENT_HEX[pt.accent],
                      color: ACCENT_HEX[pt.accent],
                    }}
                  >
                    {pt.num}
                  </span>
                  <Icon className="w-4 h-4" style={{ color: ACCENT_HEX[pt.accent] }} />
                  <h3 className="text-[18px] font-bold text-[#F8FAFC]">{pt.title}</h3>
                </div>
                <p className="mt-2.5 text-[14px] text-[#CBD5E1] leading-relaxed">{pt.text}</p>
              </div>
            );
          })}
        </div>
      </SlideChrome>
    );
  }

  if (slide.layout === 'real-screens') {
    const moduleImageSources = [
      SLIDE_IMAGES.slide11_telaInicial,
      SLIDE_IMAGES.slide11_catalogoTemas,
      SLIDE_IMAGES.slide11_guiaDidatico,
      SLIDE_IMAGES.slide11_quizPratico,
    ];

    return (
      <SlideChrome slide={slide}>
        <div className="grid grid-cols-2 grid-rows-2 gap-5 h-full">
          {SLIDE_11_MODULES.map((mod, idx) => (
            <div
              key={mod.title}
              className="relative rounded-xl border border-[#1E3250] bg-[#0D1729] p-4 grid grid-cols-[240px_1fr] gap-4 items-stretch"
            >
              <AccentBar accent={mod.accent} />
              <SlideImageSlot
                imageSrc={moduleImageSources[idx]}
                placeholderLabel={mod.placeholder}
                compact
              />
              <div className="flex flex-col justify-center pr-2">
                <h3
                  className="text-[17.5px] font-bold"
                  style={{ color: ACCENT_HEX[mod.accent] }}
                >
                  {mod.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#F8FAFC] leading-snug">
                  {mod.description}
                </p>
                <ul className="mt-2.5 space-y-1 text-[12.5px] text-[#CBD5E1]">
                  {mod.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </SlideChrome>
    );
  }

  if (slide.layout === 'cyberbot-split') {
    const isPart1 = slide.number === 12;
    const cards = isPart1 ? SLIDE_12_CARDS : SLIDE_13_CARDS;
    const imageSrc = isPart1
      ? SLIDE_IMAGES.slide12_cyberbotPrincipal
      : SLIDE_IMAGES.slide13_cyberbotProtecao;
    const frameLabel = isPart1
      ? 'Inserir captura atualizada: Tela principal do CyberBot'
      : 'Inserir captura atualizada: Resposta, Modo Offline ou Proteção LGPD';
    const caption = isPart1
      ? 'Espaço reservado para o print atualizado do CyberBot (entrada de dúvidas, atalhos e respostas educativas).'
      : 'Espaço reservado para print complementar do CyberBot (exemplo de orientação segura, alerta de privacidade ou modo offline).';

    return (
      <SlideChrome slide={slide}>
        <div className="grid grid-cols-[1.08fr_1fr] gap-6 h-full">
          <div className="rounded-xl border border-[#1E3250] bg-[#0D1729] p-5 flex flex-col gap-3">
            <div className="flex-1 min-h-0">
              <SlideImageSlot imageSrc={imageSrc} placeholderLabel={frameLabel} />
            </div>
            <p className="text-[13px] text-[#CBD5E1] leading-snug">{caption}</p>
          </div>

          <div className="flex flex-col justify-between gap-4">
            {cards.map((card) => (
              <div
                key={card.title}
                className="relative flex-1 rounded-xl border border-[#1E3250] bg-[#0D1729] px-6 py-4 flex flex-col justify-center"
              >
                <AccentBar accent={card.accent} />
                <h3
                  className="text-[17.5px] font-bold"
                  style={{ color: ACCENT_HEX[card.accent] }}
                >
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[14px] text-[#CBD5E1] leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </SlideChrome>
    );
  }

  // SLIDE 14 — AGRADECIMENTO (Preservação integral da página 13 original)
  return (
    <SlideChrome slide={slide}>
      <div className="grid grid-cols-[1.65fr_1fr] gap-6 h-full">
        {/* Left card */}
        <div className="relative rounded-xl border border-[#1E3250] bg-[#0D1729] p-7 flex flex-col justify-between">
          <AccentBar accent="cyan" />
          <div>
            <p className="text-[18.5px] font-bold text-[#F8FAFC] leading-snug">
              {SLIDE_14_DATA.thanksHeading}
            </p>
            <div className="mt-5 text-[12.5px] font-bold tracking-[0.08em] text-[#00C2E0]">
              {SLIDE_14_DATA.teamLabel}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-6 text-[15px] text-[#CBD5E1]">
              <ul className="space-y-3">
                {SLIDE_14_DATA.membersCol1.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
              <ul className="space-y-3">
                {SLIDE_14_DATA.membersCol2.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="text-[14px] font-bold text-[#10B981]">{SLIDE_14_DATA.footerTag}</div>
        </div>

        {/* Right QR Code card */}
        <div className="rounded-xl border border-[#1E3250] bg-[#0D1729] p-6 flex flex-col items-center justify-between">
          <div className="text-[13.5px] font-bold tracking-[0.06em] text-[#00C2E0]">
            {SLIDE_14_DATA.qrTitle}
          </div>
          <div className="p-2 rounded-xl bg-white border-2 border-dashed border-[#00C2E0]">
            <img
              src="/assets/qr-code-cybertech.png"
              alt="QR Code para acesso direto ao site CyberTech"
              className="w-[290px] h-[290px] object-contain block"
            />
          </div>
          <div className="text-[13px] text-[#8FA1B5] text-center">{SLIDE_14_DATA.qrCaption}</div>
        </div>
      </div>
    </SlideChrome>
  );
}

export function SlideCanvas({
  slide,
  direction = 1,
  fullscreen = false,
}: SlideCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.75);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        if (fullscreen) {
          setScale(Math.min(w / 1280, h / 720));
        } else {
          setScale(w / 1280);
        }
      }
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [fullscreen]);

  const stageWidth = 1280 * scale;
  const stageHeight = 720 * scale;

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={containerRef}
        data-testid={fullscreen ? 'slide-canvas-fullscreen' : 'slide-canvas'}
        className={
          fullscreen
            ? 'relative w-full h-full flex items-center justify-center overflow-hidden bg-[#060B14]'
            : 'relative w-full aspect-video overflow-hidden rounded-xl border border-[#1E3250] bg-[#060B14] shadow-2xl'
        }
      >
        <div
          className="relative overflow-hidden bg-[#060B14]"
          style={
            fullscreen
              ? { width: `${stageWidth}px`, height: `${stageHeight}px` }
              : { width: '100%', height: '100%' }
          }
        >
          <div
            className="absolute top-0 left-0 w-[1280px] h-[720px] origin-top-left"
            style={{ transform: `scale(${scale})` }}
          >
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.div
                key={slide.number}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-[1280px] h-[720px]"
              >
                <SlideContent slide={slide} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
