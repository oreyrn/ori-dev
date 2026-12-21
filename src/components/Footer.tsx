import { BUSINESS } from '../data/projects';
import { buildWhatsAppUrl } from '../utils/ori';
import { NAV_ITEMS } from './Navbar';

export default function Footer() {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl();

  return (
    <footer className="relative overflow-hidden bg-[#101010] pb-24 pt-14 text-[#FAF8F3] md:pb-14 md:pt-16">
      {/* Subtle low-contrast standalone symbol watermark bottom-right (allowed by brand.md §6 & §15) */}
      <img
        src="/assets/ori/logo-symbol-light.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-12 h-64 w-64 select-none opacity-[0.045] md:h-80 md:w-80"
        referrerPolicy="no-referrer"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 border-b border-[#2E2E2E] pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src="/assets/ori/logo-lockup-light.png"
              alt="ORI DEV — Web Architecture"
              className="h-11 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.6] text-[#ADA9A0]">
              Websites designed, built, hosted, and maintained for small local
              businesses across South Africa.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#ADA9A0]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[15px] text-[#FAF8F3] transition-colors hover:text-[#8FA8FF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#ADA9A0]">
              Contact
            </p>
            <div className="mt-4 space-y-2 text-[15px]">
              <p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF8F3] underline underline-offset-4 decoration-[#2E2E2E] transition-colors hover:border-[#8FA8FF] hover:text-[#8FA8FF] hover:decoration-[#8FA8FF]"
                >
                  WhatsApp: {BUSINESS.whatsappDisplay}
                </a>
              </p>
              <p className="text-[#ADA9A0]">{BUSINESS.owner}</p>
              <p className="text-[#ADA9A0]">{BUSINESS.location}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-[13px] leading-[1.55] text-[#ADA9A0] md:flex-row md:items-center md:justify-between">
          <p>{BUSINESS.honestyNote}</p>
          <p className="shrink-0 tabular-nums">
            © {year} {BUSINESS.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
