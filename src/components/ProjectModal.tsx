import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/projects';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export default function ProjectModal({
  project,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const [shotIndex, setShotIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setShotIndex(0);
    setZoomed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomed) {
          setZoomed(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight' && !zoomed) {
        onNavigate('next');
      } else if (e.key === 'ArrowLeft' && !zoomed) {
        onNavigate('prev');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNavigate, zoomed]);

  if (!project) return null;

  const currentShot = project.screenshots[shotIndex] ?? project.screenshots[0];
  const currentProjectPos = PORTFOLIO_PROJECTS.findIndex((p) => p.id === project.id) + 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161616]/65 p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          if (zoomed) setZoomed(false);
          else onClose();
        }
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-[1100px] flex-col overflow-hidden rounded-[10px] border border-[#DDD8CC] bg-[#FFFFFF] shadow-[0_8px_24px_rgba(22,22,22,0.16)]">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#DDD8CC] bg-[#FAF8F3] px-5 py-4 md:px-7">
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8] tabular-nums">
              {project.index} / {project.categoryLabel}
            </span>
            <span className="hidden sm:inline text-[#DDD8CC]" aria-hidden="true">|</span>
            <span className="truncate font-mono text-[11px] font-medium text-[#5F5C55]">
              {project.hostname}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#DDD8CC] bg-[#FFFFFF] text-[#161616] transition-colors hover:bg-[#F0EDE6]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-mono text-[12px] text-[#5F5C55] tabular-nums px-1">
              {currentProjectPos}/{PORTFOLIO_PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#DDD8CC] bg-[#FFFFFF] text-[#161616] transition-colors hover:bg-[#F0EDE6]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#DDD8CC] bg-[#FFFFFF] text-[#161616] transition-colors hover:bg-[#161616] hover:text-[#FAF8F3]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-5 md:p-7">
          {zoomed ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#5F5C55]">
                  Full view · {currentShot.label}
                </p>
                <button
                  type="button"
                  onClick={() => setZoomed(false)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[6px] border border-[#DDD8CC] bg-[#FAF8F3] px-3 text-[13px] font-medium text-[#161616] hover:bg-[#F0EDE6]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to details</span>
                </button>
              </div>
              <div className="flex justify-center rounded-[8px] border border-[#DDD8CC] bg-[#F0EDE6] p-3">
                <img
                  src={currentShot.src}
                  alt={currentShot.alt}
                  className="max-h-[75vh] w-auto max-w-full rounded-[4px] object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Screenshot viewer */}
              <div className="lg:col-span-7">
                <div className="relative flex flex-col overflow-hidden rounded-[8px] border border-[#DDD8CC] bg-[#F0EDE6]">
                  <div className="flex items-center justify-between border-b border-[#DDD8CC] bg-[#FFFFFF] px-3.5 py-2">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#5F5C55]">
                      {currentShot.view} · {currentShot.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoomed(true)}
                      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#2347C8] hover:underline"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Enlarge</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setZoomed(true)}
                    className="flex max-h-[460px] w-full items-start justify-center overflow-y-auto bg-[#F0EDE6] p-3 cursor-zoom-in"
                    aria-label="Enlarge current screenshot"
                  >
                    <img
                      src={currentShot.src}
                      alt={currentShot.alt}
                      className="w-full max-w-[540px] h-auto rounded-[4px] border border-[#DDD8CC] bg-[#FFFFFF] object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                </div>

                {/* Screenshot view switcher tabs */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.screenshots.map((shot, idx) => (
                    <button
                      key={`${shot.label}-${idx}`}
                      type="button"
                      onClick={() => setShotIndex(idx)}
                      className={`h-9 rounded-[6px] border px-3 text-[13px] font-medium whitespace-nowrap transition-colors ${
                        shotIndex === idx
                          ? 'border-[#2347C8] bg-[#E8EDFB] text-[#2347C8]'
                          : 'border-[#DDD8CC] bg-[#FFFFFF] text-[#5F5C55] hover:border-[#161616]/40 hover:text-[#161616]'
                      }`}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Project facts */}
              <div className="flex flex-col lg:col-span-5">
                <span className="inline-flex w-fit rounded-[4px] border border-[#DDD8CC] bg-[#FAF8F3] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#5F5C55]">
                  {project.projectType}
                </span>

                <h2
                  id="project-modal-title"
                  className="mt-4 font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.015em] text-[#161616]"
                >
                  {project.name}
                </h2>

                <p className="mt-3 text-[16px] leading-[1.6] text-[#5F5C55]">
                  {project.overview}
                </p>

                <div className="mt-6 border-t border-[#DDD8CC] pt-5">
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5F5C55]">
                    What the demo includes
                  </h3>
                  <ul className="mt-3 space-y-2 text-[14px] leading-[1.5] text-[#161616]">
                    {project.observedFeatures.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#DDD8CC] pt-5">
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5F5C55]">
                    Visual direction
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#5F5C55]">
                    {project.visualNotes}
                  </p>
                </div>

                <div className="mt-auto pt-8">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-[6px] bg-[#161616] px-6 text-[15px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#2B2B2B]"
                  >
                    <span>Open live demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <p className="mt-3 text-[12px] leading-[1.45] text-[#5F5C55]">
                    Opens in a new tab on Cloudflare Workers. Independent
                    concept — not commissioned or endorsed by the featured
                    business.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div className="flex items-center justify-between border-t border-[#DDD8CC] bg-[#FAF8F3] px-5 py-3 text-[13px] text-[#5F5C55] md:px-7">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex items-center gap-1.5 font-medium text-[#161616] hover:text-[#2347C8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Previous demo</span>
          </button>
          <span className="hidden sm:inline font-mono text-[11px] text-[#5F5C55]">
            Use arrow keys to browse · Esc to close
          </span>
          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex items-center gap-1.5 font-medium text-[#161616] hover:text-[#2347C8]"
          >
            <span>Next demo</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
