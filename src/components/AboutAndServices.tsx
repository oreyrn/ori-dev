import { ArrowRight, Check } from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/projects';

export default function AboutAndServices() {
  return (
    <>
      {/* Positioning statement — plain, unboxed editorial paragraph */}
      <section
        id="about"
        className="border-b border-[#DDD8CC] bg-[#F0EDE6] py-16 md:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8]">
                About ORI DEV
              </p>
              <h2 className="mt-3 font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.015em] text-[#161616] md:text-[36px]">
                Built for shop owners, not software engineers.
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="max-w-[62ch] text-[20px] font-normal leading-[1.55] text-[#161616] md:text-[24px] md:leading-[1.5]">
                Good small businesses often lose enquiries simply because their
                website is outdated, hard to read on a phone, or missing
                altogether. ORI DEV builds clear, trustworthy websites tailored
                to how your business actually works — then stays around to keep
                them online and up to date.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#DDD8CC] pt-6 sm:grid-cols-3">
                <div>
                  <h3 className="font-display text-[17px] font-medium text-[#161616]">
                    Tailored identity
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#5F5C55]">
                    Your site reflects your business’s own colours, services,
                    and personality.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-medium text-[#161616]">
                    Practical first
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#5F5C55]">
                    Hours, prices, menus, and WhatsApp details sit where
                    customers expect them.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[17px] font-medium text-[#161616]">
                    Ongoing partner
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-[#5F5C55]">
                    Hosting and upkeep handled directly by{' '}
                    <span className="font-medium text-[#161616]">
                      {BUSINESS.owner}
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services — editorial numbered rows with hairline dividers (not a card grid) */}
      <section
        id="services"
        className="border-b border-[#DDD8CC] bg-[#FAF8F3] py-20 md:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
          <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end md:pb-16">
            <div className="max-w-[640px]">
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8]">
                What we offer
              </p>
              <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.015em] text-[#161616] md:text-[48px]">
                Build it, keep it online, and look after it.
              </h2>
            </div>
            <p className="max-w-[38ch] text-[16px] leading-[1.6] text-[#5F5C55]">
              Clear upfront pricing for the Starter Website and optional Website
              Care add-on below — additional changes are quoted separately.
            </p>
          </div>

          <div className="border-t border-[#DDD8CC]">
            {SERVICES.map((service) => (
              <div
                key={service.index}
                className="grid grid-cols-1 gap-6 border-b border-[#DDD8CC] py-10 md:grid-cols-12 md:gap-8 md:py-12"
              >
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="font-mono text-[13px] font-medium text-[#2347C8] tabular-nums">
                    {service.index}
                  </span>
                  <h3 className="font-display text-[26px] font-medium leading-[1.2] tracking-[-0.01em] text-[#161616] md:text-[32px]">
                    {service.title}
                  </h3>
                </div>

                <div className="md:col-span-5">
                  <p className="max-w-[54ch] text-[17px] leading-[1.6] text-[#161616]">
                    {service.summary}
                  </p>
                  <p className="mt-4 text-[14px] leading-[1.55] text-[#5F5C55]">
                    {service.glossary}
                  </p>
                </div>

                <div className="md:col-span-3">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5F5C55]">
                    Included
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {service.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#161616]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2347C8]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-[14px] text-[#5F5C55]">
              See the Starter Website (R700 once-off) and optional Website Care
              (R150/month) below.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#pricing"
                className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2347C8] underline underline-offset-4 decoration-1 transition-all hover:decoration-2"
              >
                <span>View pricing</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#work"
                className="text-[15px] font-medium text-[#161616] underline underline-offset-4 decoration-[#DDD8CC] transition-colors hover:decoration-[#161616]"
              >
                See the demos
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
