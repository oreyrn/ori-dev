import { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import {
  BUSINESS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/projects';
import { filterProjects } from '../utils/ori';

interface PortfolioProps {
  onSelectProject: (project: PortfolioProject) => void;
}

function BrowserStrip({ hostname }: { hostname: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-[#DDD8CC] bg-[#FFFFFF] px-3.5 py-2.5">
      <span className="h-2 w-2 rounded-full bg-[#D1CCC0]" aria-hidden="true" />
      <span className="h-2 w-2 rounded-full bg-[#D1CCC0]" aria-hidden="true" />
      <span className="h-2 w-2 rounded-full bg-[#D1CCC0]" aria-hidden="true" />
      <span className="ml-2 truncate font-mono text-[11px] font-medium text-[#5F5C55]">
        {hostname}
      </span>
    </div>
  );
}

function ProjectMeta({
  project,
  onSelectProject,
  featured = false,
}: {
  project: PortfolioProject;
  onSelectProject: (project: PortfolioProject) => void;
  featured?: boolean;
}) {
  return (
    <div className="mt-5 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8] tabular-nums">
          Project {project.index} / {project.categoryLabel}
        </span>
        <span className="rounded-[4px] border border-[#DDD8CC] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#5F5C55]">
          {project.projectType}
        </span>
      </div>

      <h3
        className={`font-display font-semibold tracking-[-0.015em] text-[#161616] ${
          featured ? 'text-[28px] md:text-[36px] leading-[1.12]' : 'text-[24px] md:text-[28px] leading-[1.18]'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className="text-left underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#2347C8] rounded-[2px]"
        >
          {project.name}
        </button>
      </h3>

      <p className="max-w-[58ch] text-[16px] leading-[1.6] text-[#5F5C55]">
        {project.summary}
      </p>

      <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2347C8] underline underline-offset-4 decoration-1 transition-all hover:decoration-2"
          aria-label={`Open live demo for ${project.name} (opens in a new tab)`}
        >
          <span>Open live demo</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>

        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className="text-[15px] font-medium text-[#161616] underline underline-offset-4 decoration-[#DDD8CC] transition-colors hover:decoration-[#161616]"
        >
          View screenshots
        </button>
      </div>
    </div>
  );
}

export default function Portfolio({ onSelectProject }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const filtered = filterProjects(PORTFOLIO_PROJECTS, activeCategory);
  const showFeatured = activeCategory === 'All' && filtered.length > 0;
  const featuredProject = showFeatured ? filtered[0] : null;
  const gridProjects = showFeatured ? filtered.slice(1) : filtered;

  return (
    <section
      id="work"
      className="border-b border-[#DDD8CC] bg-[#F0EDE6] py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
        {/* Intro */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[660px]">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8]">
              Selected work · 6 demonstrations
            </p>
            <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.015em] text-[#161616] md:text-[48px]">
              Six businesses, six completely different websites.
            </h2>
            <p className="mt-4 max-w-[58ch] text-[17px] leading-[1.6] text-[#5F5C55]">
              Six website demonstrations, each built to show how a different
              kind of local business could look online. Open any of them and try
              it on your phone.
            </p>
          </div>

          {/* Interactive category filter chips (functional buttons per brand.md §8) */}
          <div
            role="tablist"
            aria-label="Filter portfolio by business category"
            className="flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              const count = filterProjects(PORTFOLIO_PROJECTS, category).length;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${
                    selected
                      ? 'border-[#2347C8]/25 bg-[#E8EDFB] text-[#2347C8]'
                      : 'border-[#DDD8CC] bg-[#FFFFFF] text-[#5F5C55] hover:border-[#161616]/40 hover:text-[#161616]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[11px] tabular-nums opacity-75">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Standing honesty note */}
        <div className="mt-8 flex items-start gap-3 border-y border-[#DDD8CC] py-4 text-[14px] leading-[1.55] text-[#5F5C55]">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2347C8]"
            aria-hidden="true"
          />
          <p>{BUSINESS.honestyNote}</p>
        </div>

        {/* Featured wide project when viewing All */}
        {featuredProject && (
          <article className="group mt-12 grid grid-cols-1 items-center gap-8 border-b border-[#DDD8CC] pb-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div
                className="relative grid grid-cols-12 items-end gap-3.5 rounded-[10px] border border-[#DDD8CC] p-4 sm:p-6"
                style={{ backgroundColor: featuredProject.stageTint }}
              >
                <div className="col-span-12 sm:col-span-9 overflow-hidden rounded-[8px] border border-[#DDD8CC] bg-[#FFFFFF]">
                  <BrowserStrip hostname={featuredProject.hostname} />
                  <button
                    type="button"
                    onClick={() => onSelectProject(featuredProject)}
                    aria-label={`Inspect screenshots for ${featuredProject.name}`}
                    className="block w-full aspect-[1080/1100] overflow-hidden bg-[#0E1318] text-left cursor-pointer"
                  >
                    <img
                      src={featuredProject.primaryImage}
                      alt={featuredProject.primaryAlt}
                      loading="lazy"
                      className="preview-scroll-img w-full h-auto min-h-full object-cover object-top"
                      style={
                        {
                          '--scroll-shift': featuredProject.scrollShift ?? '0%',
                        } as React.CSSProperties
                      }
                      referrerPolicy="no-referrer"
                    />
                  </button>
                </div>

                {/* Paired phone preview sitting beside desktop frame with zero text obstruction */}
                {featuredProject.pairedMobileImage && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(featuredProject)}
                    aria-label={`View mobile slider preview for ${featuredProject.name}`}
                    className="hidden sm:block sm:col-span-3 overflow-hidden rounded-[10px] border border-[#2E2E2E] bg-[#0E1318] shadow-[0_8px_24px_rgba(22,22,22,0.12)] transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
                  >
                    <div className="aspect-[9/13] w-full overflow-hidden">
                      <img
                        src={featuredProject.pairedMobileImage}
                        alt={featuredProject.pairedMobileAlt ?? ''}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <ProjectMeta
                project={featuredProject}
                onSelectProject={onSelectProject}
                featured
              />
              <ul className="mt-6 space-y-2 border-t border-[#DDD8CC] pt-5 text-[14px] leading-[1.5] text-[#5F5C55]">
                {featuredProject.observedFeatures.slice(0, 3).map((feat) => (
                  <li key={feat}>— {feat}</li>
                ))}
              </ul>
            </div>
          </article>
        )}

        {/* Irregular editorial 2-column grid for remaining projects */}
        <div
          className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-8 md:gap-y-14"
          data-testid="portfolio-grid"
        >
          {gridProjects.map((project, idx) => {
            // Alternating wide (7 cols) / narrow (5 cols) composition so rows never look cloned
            const colSpan =
              activeCategory !== 'All'
                ? 'md:col-span-6'
                : idx === 0
                ? 'md:col-span-7'
                : idx === 1
                ? 'md:col-span-5'
                : idx === 2
                ? 'md:col-span-5'
                : idx === 3
                ? 'md:col-span-7'
                : 'md:col-span-12';

            const isFullWidthLast = activeCategory === 'All' && idx === 4;
            const hasPhone = Boolean(project.pairedMobileImage);

            return (
              <article
                key={project.id}
                className={`group ${colSpan} ${
                  isFullWidthLast
                    ? 'grid grid-cols-1 items-center gap-8 border-t border-[#DDD8CC] pt-12 lg:grid-cols-12 lg:gap-12'
                    : 'flex flex-col'
                }`}
              >
                <div className={isFullWidthLast ? 'lg:col-span-7' : 'w-full'}>
                  <div
                    className={`relative rounded-[10px] border border-[#DDD8CC] p-3.5 sm:p-5 ${
                      hasPhone ? 'grid grid-cols-12 items-end gap-3' : ''
                    }`}
                    style={{ backgroundColor: project.stageTint }}
                  >
                    <div
                      className={`overflow-hidden rounded-[8px] border border-[#DDD8CC] bg-[#FFFFFF] ${
                        hasPhone ? 'col-span-12 sm:col-span-9' : 'w-full'
                      }`}
                    >
                      <BrowserStrip hostname={project.hostname} />
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Inspect screenshots for ${project.name}`}
                        className={`block w-full overflow-hidden bg-[#FFFFFF] text-left cursor-pointer ${
                          project.layoutHint === 'tall' && activeCategory === 'All'
                            ? 'aspect-[4/3.6]'
                            : 'aspect-[16/10]'
                        }`}
                      >
                        <img
                          src={project.primaryImage}
                          alt={project.primaryAlt}
                          loading="lazy"
                          className="preview-scroll-img w-full h-auto min-h-full object-cover object-top"
                          style={
                            {
                              '--scroll-shift': project.scrollShift ?? '0%',
                            } as React.CSSProperties
                          }
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    </div>

                    {/* Side-by-side paired mobile preview on selected projects */}
                    {project.pairedMobileImage && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`View mobile screenshot for ${project.name}`}
                        className="hidden sm:block sm:col-span-3 overflow-hidden rounded-[8px] border border-[#DDD8CC] bg-[#FFFFFF] shadow-[0_8px_24px_rgba(22,22,22,0.08)] transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
                      >
                        <div className="aspect-[9/14] w-full overflow-hidden">
                          <img
                            src={project.pairedMobileImage}
                            alt={project.pairedMobileAlt ?? ''}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </button>
                    )}
                  </div>
                </div>

                <div className={isFullWidthLast ? 'lg:col-span-5' : 'w-full'}>
                  <ProjectMeta
                    project={project}
                    onSelectProject={onSelectProject}
                    featured={isFullWidthLast}
                  />
                  {isFullWidthLast && (
                    <ul className="mt-6 space-y-2 border-t border-[#DDD8CC] pt-5 text-[14px] leading-[1.5] text-[#5F5C55]">
                      {project.observedFeatures.slice(0, 3).map((feat) => (
                        <li key={feat}>— {feat}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Empty filter safeguard */}
        {filtered.length === 0 && (
          <div className="mt-12 rounded-[10px] border border-[#DDD8CC] bg-[#FFFFFF] p-10 text-center">
            <p className="text-[16px] text-[#5F5C55]">
              No demonstrations match this category yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 inline-flex h-10 items-center justify-center rounded-[6px] bg-[#161616] px-5 text-[14px] font-semibold text-[#FAF8F3]"
            >
              Show all 6 demos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
