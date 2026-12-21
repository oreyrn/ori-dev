import { BUSINESS, PROCESS_STEPS, VALUE_POINTS } from '../data/projects';

export default function ProcessAndWhy() {
  return (
    <section
      id="process"
      className="border-b border-[#DDD8CC] bg-[#FAF8F3] py-20 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
        {/* Horizontal hairline timeline */}
        <div className="max-w-[660px]">
          <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8]">
            How it works
          </p>
          <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.015em] text-[#161616] md:text-[48px]">
            A straightforward process from first message to launch.
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#5F5C55]">
            If you have never had a website built before, you do not need a
            technical brief. Here is how we move from an idea to a live site.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 border-t border-[#DDD8CC] pt-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {PROCESS_STEPS.map((step) => (
            <li key={step.index} className="relative flex flex-col">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[12px] font-medium text-[#2347C8] tabular-nums">
                  {step.index}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden lg:block h-px flex-1 bg-[#DDD8CC]"
                />
              </div>
              <h3 className="mt-4 font-display text-[21px] font-medium leading-[1.25] text-[#161616]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5F5C55]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>

        {/* Why small businesses work with ORI DEV — quiet, honest, zero invented metrics */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#DDD8CC] pt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8]">
              Why ORI DEV
            </p>
            <h2 className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.015em] text-[#161616] md:text-[34px]">
              Practical craft without agency noise.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#5F5C55]">
              Run directly by{' '}
              <span className="font-medium text-[#161616]">
                {BUSINESS.owner}
              </span>{' '}
              in {BUSINESS.location}. When you send a message, you speak to the
              person designing, building, and looking after your website.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {VALUE_POINTS.map((point) => (
              <div
                key={point.title}
                className="border-t border-[#DDD8CC] pt-5"
              >
                <h3 className="font-display text-[20px] font-medium leading-[1.3] text-[#161616]">
                  {point.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#5F5C55]">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Plain honesty panel on the six demos */}
        <div className="mt-16 rounded-[10px] border border-[#DDD8CC] bg-[#F0EDE6] p-6 md:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="max-w-[70ch]">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5F5C55]">
                A note on our portfolio
              </p>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#161616]">
                We believe trust starts with honesty. There are no fabricated
                reviews, client counts, or fake awards on this site. The six
                websites shown above are independent concepts created by{' '}
                {BUSINESS.name} to demonstrate the kind of online presence we
                build for small local businesses.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-[6px] border border-[#161616] bg-transparent px-5 text-[14px] font-semibold text-[#161616] whitespace-nowrap transition-colors hover:bg-[#FAF8F3]"
            >
              Ask a question
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
