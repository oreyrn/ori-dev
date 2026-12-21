import { ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/projects';
import { buildWhatsAppUrl } from '../utils/ori';

export default function Hero() {
  const waUrl = buildWhatsAppUrl();

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-[#DDD8CC] bg-[#FAF8F3] drafting-grid"
    >
      <div className="mx-auto max-w-[1280px] px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-24 lg:px-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: plain, trustworthy messaging */}
          <div className="animate-hero-in lg:col-span-6">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8]">
              Web architecture · {BUSINESS.location}
            </p>

            <h1 className="mt-5 font-display text-[40px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#161616] sm:text-[52px] lg:text-[62px]">
              Clear, dependable websites for small local businesses.
            </h1>

            <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.6] text-[#5F5C55] md:text-[19px] md:leading-[1.55]">
              ORI DEV designs, builds, hosts, and looks after websites so your
              customers can find your services, pricing, and WhatsApp details
              easily — especially on their phone.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 md:h-[52px] items-center justify-center gap-2.5 rounded-[6px] bg-[#161616] px-7 text-[16px] font-semibold tracking-[0.01em] text-[#FAF8F3] whitespace-nowrap transition-colors duration-150 hover:bg-[#2B2B2B] active:scale-[0.99]"
              >
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>Discuss your project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#work"
                className="inline-flex h-12 md:h-[52px] items-center justify-center rounded-[6px] border border-[#161616] bg-transparent px-7 text-[16px] font-semibold tracking-[0.01em] text-[#161616] whitespace-nowrap transition-colors duration-150 hover:bg-[#F0EDE6] active:scale-[0.99]"
              >
                Explore our work
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#DDD8CC] pt-5 text-[14px] text-[#5F5C55]">
              <span>Build, host &amp; maintain</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#B8B2A6]">·</span>
              <span>WhatsApp: {BUSINESS.whatsappDisplay}</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#B8B2A6]">·</span>
              <span>6 live demos below</span>
            </div>
          </div>

          {/* Right column: Staggered collage of real, cropped demo previews on a neutral stage */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[600px] lg:max-w-none">
              {/* Restrained drafting corner ticks around the stage */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -left-2.5 h-3.5 w-3.5 border-t border-l border-[#161616]/40"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -right-2.5 h-3.5 w-3.5 border-t border-r border-[#161616]/40"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-3.5 w-3.5 border-b border-l border-[#161616]/40"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-3.5 w-3.5 border-b border-r border-[#161616]/40"
              />

              <div className="relative grid grid-cols-12 gap-3.5 items-end">
                {/* Main wide preview: Café @ Creative */}
                <a
                  href="#work"
                  aria-label="Preview Café @ Creative website demonstration in portfolio"
                  className="group col-span-12 sm:col-span-8 overflow-hidden rounded-[10px] border border-[#DDD8CC] bg-[#222222] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-1.5 border-b border-[#DDD8CC] bg-[#F0EDE6] px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#C8C3B7]" aria-hidden="true" />
                    <span className="h-2 w-2 rounded-full bg-[#C8C3B7]" aria-hidden="true" />
                    <span className="h-2 w-2 rounded-full bg-[#C8C3B7]" aria-hidden="true" />
                    <span className="ml-2 truncate font-mono text-[11px] font-medium text-[#5F5C55]">
                      cafe-creative.oreyrn.workers.dev
                    </span>
                  </div>
                  <div className="w-full overflow-hidden bg-[#222222]">
                    <img
                      src="/assets/projects/cafe-hero.jpg"
                      alt="Café @ Creative independent concept website preview"
                      className="h-auto w-full max-h-[390px] object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </a>

                {/* Secondary tall preview: Street Spec Detailing */}
                <a
                  href="#work"
                  aria-label="Preview Street Spec Detailing mobile website demonstration in portfolio"
                  className="group col-span-6 sm:col-span-4 overflow-hidden rounded-[10px] border border-[#DDD8CC] bg-[#101010] shadow-[0_8px_24px_rgba(22,22,22,0.08)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-center border-b border-[#2E2E2E] bg-[#1C1C1C] px-2.5 py-1.5">
                    <span className="truncate font-mono text-[10px] font-medium text-[#ADA9A0]">
                      street-spec-mk-2
                    </span>
                  </div>
                  <div className="aspect-[1080/1350] w-full overflow-hidden bg-[#0E1318]">
                    <img
                      src="/assets/projects/street-spec-slider-crop.jpg"
                      alt="Street Spec Detailing mobile call-out fee estimator preview"
                      className="h-full w-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </a>

                {/* Lower left preview: Alberton Driving School */}
                <a
                  href="#work"
                  aria-label="Preview Alberton Driving School website demonstration in portfolio"
                  className="group col-span-6 sm:col-span-5 overflow-hidden rounded-[10px] border border-[#DDD8CC] bg-[#FFFFFF] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[1080/948] w-full overflow-hidden bg-[#FFFFFF]">
                    <img
                      src="/assets/projects/alberton-hero.jpg"
                      alt="Alberton Driving School independent concept preview"
                      className="h-full w-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </a>

                {/* Lower right preview: The Beauty Edit */}
                <a
                  href="#work"
                  aria-label="Preview The Beauty Edit website demonstration in portfolio"
                  className="group col-span-12 sm:col-span-7 overflow-hidden rounded-[10px] border border-[#DDD8CC] bg-[#FDF2F6] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-1.5 border-b border-[#DDD8CC] bg-[#F0EDE6] px-3 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8C3B7]" aria-hidden="true" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8C3B7]" aria-hidden="true" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8C3B7]" aria-hidden="true" />
                    <span className="ml-1.5 truncate font-mono text-[10px] font-medium text-[#5F5C55]">
                      the-beauty-edits.oreyrn.workers.dev
                    </span>
                  </div>
                  <div className="aspect-[1080/962] w-full overflow-hidden bg-[#FDF2F6]">
                    <img
                      src="/assets/projects/beauty-hero.jpg"
                      alt="The Beauty Edit independent concept preview"
                      className="h-full w-full object-contain object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
