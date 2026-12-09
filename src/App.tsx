import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  PRESENTERS,
  SLIDES,
  ACCENT_HEX,
  type PresenterId,
} from './slides/deckData';
import { SLIDE_IMAGE_HINTS } from './slides/slideImages';
import { buildCyberTechPptx } from './slides/pptxBuilder';
import { SlideCanvas } from './components/SlideCanvas';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  X,
  Check,
  Loader2,
  ImagePlus,
  Users,
} from 'lucide-react';

type FilterMode = 'all' | PresenterId;

async function fetchQrAsDataUrl(): Promise<string> {
  const res = await fetch('/assets/qr-code-cybertech.png');
  if (!res.ok) {
    throw new Error('Não foi possível carregar o QR Code original da página 13.');
  }
  const blob = await res.blob();
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Falha ao converter QR Code.'));
    reader.readAsDataURL(blob);
  });
}

export default function App() {
  const [{ slideNumber: activeSlideNumber, direction }, setSlideState] = useState<{
    slideNumber: number;
    direction: 1 | -1;
  }>({ slideNumber: 1, direction: 1 });
  const [filter, setFilter] = useState<FilterMode>('all');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [exportState, setExportState] = useState<'idle' | 'generating' | 'done' | 'error'>('idle');
  const [exportMessage, setExportMessage] = useState<string>('');

  const filteredSlides = useMemo(() => {
    if (filter === 'all') return SLIDES;
    return SLIDES.filter((s) => s.presenter === filter);
  }, [filter]);

  const activeSlide = useMemo(
    () => SLIDES.find((s) => s.number === activeSlideNumber) ?? SLIDES[0],
    [activeSlideNumber]
  );

  const activePresenter = useMemo(
    () => PRESENTERS.find((p) => p.id === activeSlide.presenter) ?? PRESENTERS[0],
    [activeSlide.presenter]
  );

  const navigateToSlide = useCallback((nextNumber: number) => {
    setSlideState((prev) => {
      if (prev.slideNumber === nextNumber) return prev;
      return {
        slideNumber: nextNumber,
        direction: nextNumber > prev.slideNumber ? 1 : -1,
      };
    });
  }, []);

  const handleSelectFilter = (nextFilter: FilterMode) => {
    setFilter(nextFilter);
    if (nextFilter !== 'all') {
      const firstMatch = SLIDES.find((s) => s.presenter === nextFilter);
      if (firstMatch && activeSlide.presenter !== nextFilter) {
        navigateToSlide(firstMatch.number);
      }
    }
  };

  const goPrev = useCallback(() => {
    const idx = filteredSlides.findIndex((s) => s.number === activeSlideNumber);
    if (idx > 0) {
      navigateToSlide(filteredSlides[idx - 1].number);
    } else if (activeSlideNumber > 1 && filter === 'all') {
      navigateToSlide(activeSlideNumber - 1);
    }
  }, [filteredSlides, activeSlideNumber, filter, navigateToSlide]);

  const goNext = useCallback(() => {
    const idx = filteredSlides.findIndex((s) => s.number === activeSlideNumber);
    if (idx >= 0 && idx < filteredSlides.length - 1) {
      navigateToSlide(filteredSlides[idx + 1].number);
    } else if (activeSlideNumber < SLIDES.length && filter === 'all') {
      navigateToSlide(activeSlideNumber + 1);
    }
  }, [filteredSlides, activeSlideNumber, filter, navigateToSlide]);

  const enterFullscreen = useCallback(() => {
    setIsFullscreen(true);
    const root = document.documentElement;
    if (root.requestFullscreen && !document.fullscreenElement) {
      root.requestFullscreen().catch(() => {});
    }
  }, []);

  const exitFullscreen = useCallback(() => {
    setIsFullscreen(false);
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'Escape' && isFullscreen) {
        exitFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goPrev, goNext, isFullscreen, exitFullscreen]);

  const handleDownloadPptx = async () => {
    try {
      setExportState('generating');
      setExportMessage('');
      const qrData = await fetchQrAsDataUrl();
      const buffer = await buildCyberTechPptx({ qrImageData: qrData });
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'CyberTech_Apresentacao_Organizada.pptx';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setExportState('done');
      setExportMessage('Arquivo CyberTech_Apresentacao_Organizada.pptx baixado.');
      window.setTimeout(() => setExportState('idle'), 4000);
    } catch (err) {
      setExportState('error');
      setExportMessage(
        err instanceof Error ? err.message : 'Erro ao gerar o arquivo PowerPoint.'
      );
    }
  };

  const activeIndexInFilter = filteredSlides.findIndex((s) => s.number === activeSlideNumber);
  const canPrev = activeIndexInFilter > 0;
  const canNext = activeIndexInFilter >= 0 && activeIndexInFilter < filteredSlides.length - 1;

  return (
    <div className="min-h-screen bg-[#050911] text-slate-100 flex flex-col">
      {/* Top Bar Contract: 3 zones */}
      <header className="sticky top-0 z-30 bg-[#050911]/95 backdrop-blur border-b border-slate-800/90 px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0"
        >
          CyberTech
        </a>

        <nav
          aria-label="Filtro por integrante"
          className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-[#0B1220] border border-slate-800"
        >
          <button
            type="button"
            onClick={() => handleSelectFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'all'
                ? 'bg-[#122238] text-cyan-300'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            Todos (14)
          </button>
          {PRESENTERS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectFilter(p.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === p.id
                  ? 'bg-[#122238] text-cyan-300'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleDownloadPptx}
            disabled={exportState === 'generating'}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 disabled:opacity-60 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {exportState === 'generating' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : exportState === 'done' ? (
              <Check className="w-4 h-4" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>
              {exportState === 'generating'
                ? 'Gerando PPTX...'
                : exportState === 'done'
                ? 'PPTX Baixado'
                : 'Baixar PPTX'}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile presenter selector */}
      <div className="md:hidden border-b border-slate-800 px-3 py-2 grid grid-cols-4 gap-1 bg-[#080E1A]">
        <button
          type="button"
          onClick={() => handleSelectFilter('all')}
          className={`px-1.5 py-2 text-[11px] font-medium rounded-md text-center whitespace-nowrap ${
            filter === 'all' ? 'bg-[#122238] text-cyan-300' : 'text-slate-400'
          }`}
        >
          Todos (14)
        </button>
        {PRESENTERS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => handleSelectFilter(p.id)}
            className={`px-1.5 py-2 text-[11px] font-medium rounded-md text-center whitespace-nowrap ${
              filter === p.id ? 'bg-[#122238] text-cyan-300' : 'text-slate-400'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 items-start">
        {/* Left Sidebar: Ordered Slides grouped by Presenter */}
        <aside
          aria-label="Lista de slides organizada por integrante"
          className="order-2 lg:order-1 rounded-xl border border-slate-800 bg-[#0A111F] p-4 space-y-5 lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Ordem da Apresentação</span>
            </div>
            <span className="text-xs text-slate-400 tabular-nums">14 slides</span>
          </div>

          {PRESENTERS.filter((p) => filter === 'all' || filter === p.id).map((group) => {
            const groupSlides = SLIDES.filter((s) => s.presenter === group.id);
            return (
              <section key={group.id} className="space-y-2">
                <div className="flex items-baseline justify-between gap-2 px-1">
                  <h2
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: ACCENT_HEX[group.accent] }}
                  >
                    {group.label} · {group.slideRange}
                  </h2>
                </div>
                <p className="px-1 text-xs text-slate-400 leading-relaxed">
                  {group.roleTitle}
                </p>

                <div className="space-y-1.5 pt-1">
                  {groupSlides.map((s) => {
                    const isActive = s.number === activeSlideNumber;
                    return (
                      <button
                        key={s.number}
                        type="button"
                        onClick={() => navigateToSlide(s.number)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer flex items-start gap-2.5 ${
                          isActive
                            ? 'bg-[#101E34] border-cyan-500/60 text-slate-50'
                            : 'bg-[#080E1A] border-slate-800/70 text-slate-300 hover:border-slate-700 hover:text-slate-100'
                        }`}
                      >
                        <span
                          className={`text-xs font-mono font-semibold tabular-nums mt-0.5 ${
                            isActive ? 'text-cyan-300' : 'text-slate-500'
                          }`}
                        >
                          {String(s.number).padStart(2, '0')}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold leading-snug truncate">
                            {s.title}
                          </div>
                          {s.hasImagePlaceholder && (
                            <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                              <ImagePlus className="w-3 h-3 text-cyan-400/80 shrink-0" />
                              <span>Espaço para print atualizado</span>
                            </div>
                          )}
                          {s.number === 14 && (
                            <div className="mt-0.5 text-[11px] text-emerald-400/90">
                              Página 13 preservada + QR Code
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </aside>

        {/* Right Workspace: Active Slide Stage & Presenter Recall Notes */}
        <section className="order-1 lg:order-2 min-w-0 space-y-4">
          {exportMessage && (
            <div
              role="status"
              className={`rounded-lg border px-4 py-2.5 text-xs font-medium ${
                exportState === 'error'
                  ? 'border-red-500/40 bg-red-950/40 text-red-200'
                  : 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
              }`}
            >
              {exportMessage}
            </div>
          )}

          {/* Stage Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0A111F] px-4 py-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span
                  className="font-semibold"
                  style={{ color: ACCENT_HEX[activePresenter.accent] }}
                >
                  {activePresenter.label}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activePresenter.roleTitle}</span>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-slate-50 truncate">
                {String(activeSlide.number).padStart(2, '0')}. {activeSlide.title}
              </h1>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                disabled={!canPrev}
                aria-label="Slide anterior"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-700 bg-[#080E1A] hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <span className="px-2.5 text-xs font-mono font-semibold text-cyan-300 tabular-nums whitespace-nowrap">
                {activeSlide.pageLabel}
              </span>

              <button
                type="button"
                onClick={goNext}
                disabled={!canNext}
                aria-label="Próximo slide"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-700 bg-[#080E1A] hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Próximo</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={enterFullscreen}
                aria-label="Abrir slide em tela cheia"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-700 bg-[#080E1A] hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Tela cheia</span>
              </button>
            </div>
          </div>

          {/* 16:9 Slide Preview */}
          <SlideCanvas slide={activeSlide} direction={direction} />

          {/* Presenter Cues & Image Placement Guide */}
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-4">
            <div className="rounded-xl border border-slate-800 bg-[#0A111F] p-5">
              <h2 className="text-sm font-bold text-slate-100">
                Pontos-chave para lembrar na apresentação
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Estes lembretes também estão incluídos nas Notas do Apresentador dentro do arquivo .pptx.
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {activeSlide.presenterCues.map((cue, idx) => (
                  <li
                    key={cue}
                    className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                  >
                    <span className="text-xs font-mono font-bold text-cyan-400 tabular-nums mt-1">
                      0{idx + 1}
                    </span>
                    <span>{cue}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0A111F] p-5 flex flex-col justify-between gap-4">
              <div>
                <h2 className="text-sm font-bold text-slate-100">
                  {activeSlide.hasImagePlaceholder
                    ? 'Onde colocar suas imagens'
                    : 'Divisão para os 3 integrantes'}
                </h2>
                {activeSlide.hasImagePlaceholder ? (
                  <div className="mt-2 space-y-2.5 text-xs text-slate-300 leading-relaxed">
                    <p>{activeSlide.imageNote}</p>
                    <div className="rounded-lg border border-slate-800 bg-[#070D19] p-2.5 space-y-1.5">
                      <div className="text-[11px] font-semibold text-cyan-300">
                        Para inserir no site, edite <code className="font-mono">src/slides/slideImages.ts</code>:
                      </div>
                      {(SLIDE_IMAGE_HINTS[activeSlide.number] ?? []).map((slot) => (
                        <div key={slot.key} className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="text-slate-400">{slot.label}</span>
                          <code className="font-mono text-slate-200">{slot.key}</code>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-2.5 space-y-2 text-xs text-slate-300">
                    {PRESENTERS.map((p) => (
                      <div key={p.id} className="flex items-center justify-between gap-2">
                        <span
                          className="font-semibold"
                          style={{ color: ACCENT_HEX[p.accent] }}
                        >
                          {p.label}
                        </span>
                        <span className="text-slate-400 tabular-nums">{p.slideRange}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-400">
                  Estética original preservada (16:9)
                </span>
                <button
                  type="button"
                  onClick={handleDownloadPptx}
                  className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Exportar .pptx agora
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* True Fullscreen Presentation Overlay */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização em tela cheia"
          className="fixed inset-0 z-50 bg-[#060B14] overflow-hidden"
        >
          <SlideCanvas slide={activeSlide} direction={direction} fullscreen />

          <div className="fixed bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#060B14]/90 backdrop-blur px-2.5 py-1 opacity-20 hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
            <button
              type="button"
              onClick={goPrev}
              disabled={!canPrev}
              aria-label="Slide anterior em tela cheia"
              className="px-2.5 py-1 rounded-lg hover:bg-slate-800 text-xs font-medium text-slate-200 disabled:opacity-40 cursor-pointer"
            >
              Anterior
            </button>
            <span className="px-1.5 text-xs font-mono font-semibold text-cyan-300 tabular-nums">
              {activeSlide.pageLabel}
            </span>
            <button
              type="button"
              onClick={goNext}
              disabled={!canNext}
              aria-label="Próximo slide em tela cheia"
              className="px-2.5 py-1 rounded-lg hover:bg-slate-800 text-xs font-medium text-slate-200 disabled:opacity-40 cursor-pointer"
            >
              Próximo
            </button>
            <button
              type="button"
              onClick={exitFullscreen}
              aria-label="Sair da tela cheia"
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
