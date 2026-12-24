import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
  Minus,
} from 'lucide-react';
import {
  CARE_CANCELLATION_POLICY,
  PRICING_FAQS,
  STARTER_WEBSITE_PACKAGE,
  WEBSITE_CARE_PACKAGE,
  type PricingPackage,
} from '../data/pricing';
import { buildPackageWhatsAppUrl } from '../utils/ori';

function PackageCard({ pkg }: { pkg: PricingPackage }) {
  const isStarter = !pkg.isOptional;
  const waUrl = buildPackageWhatsAppUrl(pkg.whatsappMessage);

  return (
    <article
      id={`package-${pkg.id}`}
      className={`flex h-full flex-col rounded-[10px] border p-7 md:p-9 ${
        isStarter
          ? 'border-[#161616] bg-[#FFFFFF]'
          : 'border-[#DDD8CC] bg-[#FAF8F3]'
      }`}
    >
      {/* Top row: package index + restrained badge */}
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8] tabular-nums">
          Package {pkg.index}
        </span>
        <span
          className={`rounded-[4px] border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.05em] ${
            isStarter
              ? 'border-[#2347C8]/25 bg-[#E8EDFB] text-[#2347C8]'
              : 'border-[#DDD8CC] bg-[#F0EDE6] text-[#5F5C55]'
          }`}
        >
          {pkg.badge}
        </span>
      </div>

      {/* Title & description */}
      <h3 className="mt-5 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.015em] text-[#161616] md:text-[32px]">
        {pkg.name}
      </h3>
      <p className="mt-3 text-[16px] leading-[1.6] text-[#5F5C55]">
        {pkg.description}
      </p>

      {/* Price block — clearly separates once-off development fee vs optional monthly fee */}
      <div className="mt-6 border-y border-[#DDD8CC] py-5">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-[44px] font-semibold leading-none tracking-[-0.025em] text-[#161616] tabular-nums md:text-[50px]">
            {pkg.price}
          </span>
          {pkg.billingSuffix && (
            <span className="font-display text-[20px] font-medium text-[#5F5C55]">
              {pkg.billingSuffix}
            </span>
          )}
        </div>
        <p className="mt-2 font-mono text-[12px] font-medium uppercase tracking-[0.05em] text-[#5F5C55]">
          {pkg.paymentType}
        </p>
      </div>

      {/* Scope (Starter Website) */}
      {pkg.scope && (
        <div className="mt-6 rounded-[6px] border border-[#DDD8CC] bg-[#FAF8F3] px-4 py-3.5">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#2347C8]">
            Scope
          </p>
          <p className="mt-1.5 text-[14px] leading-[1.55] text-[#161616]">
            {pkg.scope}
          </p>
        </div>
      )}

      {/* Included features */}
      <div className="mt-6">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5F5C55]">
          Included features
        </p>
        <ul className="mt-3.5 space-y-3">
          {pkg.includedFeatures.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-[15px] leading-[1.5] text-[#161616]"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#2347C8]"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Content update limitations (Website Care) */}
      {pkg.updateLimits && (
        <div className="mt-6 border-t border-[#DDD8CC] pt-5">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5F5C55]">
            Content update limitations
          </p>

          <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-[13px] font-semibold text-[#161616]">
                {pkg.updateLimits.includedHeading}
              </p>
              <ul className="mt-2 space-y-1.5">
                {pkg.updateLimits.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13.5px] leading-[1.45] text-[#5F5C55]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2347C8]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-[#161616]">
                {pkg.updateLimits.excludedHeading}
              </p>
              <ul className="mt-2 space-y-1.5">
                {pkg.updateLimits.excluded.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13.5px] leading-[1.45] text-[#5F5C55]"
                  >
                    <Minus
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ADA9A0]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-3.5 text-[13.5px] font-medium text-[#5F5C55]">
            {pkg.updateLimits.rolloverNote}
          </p>
        </div>
      )}

      {/* Additional information beneath included features */}
      <div className="mt-6 border-t border-[#DDD8CC] pt-5">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#5F5C55]">
          Additional information
        </p>
        <div className="mt-2.5 space-y-2 text-[14px] leading-[1.55] text-[#5F5C55]">
          {pkg.additionalInfo.map((info) => (
            <p key={info.text}>
              {info.label && (
                <span className="font-semibold text-[#161616]">
                  {info.label}:{' '}
                </span>
              )}
              <span>{info.text}</span>
            </p>
          ))}
        </div>
      </div>

      {/* Bottom-aligned WhatsApp CTA matching site button hierarchy */}
      <div className="mt-auto pt-8">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`group inline-flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[6px] px-6 text-[15px] font-semibold tracking-[0.01em] transition-colors duration-150 active:scale-[0.99] ${
            isStarter
              ? 'bg-[#161616] text-[#FAF8F3] hover:bg-[#2B2B2B]'
              : 'border border-[#161616] bg-transparent text-[#161616] hover:bg-[#F0EDE6]'
          }`}
        >
          <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          <span>{pkg.ctaLabel}</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-[3px]"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}

export default function Pricing() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    PRICING_FAQS[0]?.id ?? null
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="pricing"
      className="scroll-mt-[72px] border-b border-[#DDD8CC] bg-[#F0EDE6] py-20 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end md:pb-14">
          <div className="max-w-[660px]">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8]">
              Pricing &amp; packages
            </p>
            <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.015em] text-[#161616] md:text-[48px]">
              Clear, upfront pricing with no mandatory retainers.
            </h2>
          </div>
          <p className="max-w-[40ch] text-[16px] leading-[1.6] text-[#5F5C55]">
            Start with the once-off Starter Website. Add monthly Website Care
            only if you want ongoing upkeep handled for you.
          </p>
        </div>

        {/* Two balanced pricing cards — Starter Website vs optional Website Care */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <PackageCard pkg={STARTER_WEBSITE_PACKAGE} />
          <PackageCard pkg={WEBSITE_CARE_PACKAGE} />
        </div>

        {/* Website Care Cancellation Policy */}
        <div
          id="cancellation-policy"
          className="scroll-mt-24 mt-12 rounded-[10px] border border-[#DDD8CC] bg-[#FAF8F3] p-6 md:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#2347C8]">
                Cancellation policy
              </p>
              <h3 className="mt-2.5 font-display text-[24px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#161616] md:text-[26px]">
                Website Care Cancellation Policy
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#5F5C55]">
                Website Care is flexible and optional. Cancelling your monthly
                plan will not automatically take your website offline.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {CARE_CANCELLATION_POLICY.map((term) => (
                  <li
                    key={term}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] text-[#161616]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2347C8]"
                    />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Pricing FAQ / clarifications — editorial hairline accordion */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#DDD8CC] pt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#2347C8]">
              FAQ &amp; clarifications
            </p>
            <h3 className="mt-3 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.015em] text-[#161616] md:text-[34px]">
              Common questions about pricing.
            </h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#5F5C55]">
              Plain answers on what is included, how Cloudflare Pages hosting
              works, and what happens if you decide to cancel Website Care.
            </p>
          </div>

          <div className="border-t border-[#DDD8CC] lg:col-span-8">
            {PRICING_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const triggerId = `faq-trigger-${faq.id}`;
              return (
                <div key={faq.id} className="border-b border-[#DDD8CC]">
                  <h4>
                    <button
                      id={triggerId}
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#2347C8]"
                    >
                      <span className="font-display text-[19px] font-medium leading-[1.3] text-[#161616] md:text-[21px]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5F5C55] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#2347C8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h4>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-5 pr-8 text-[15.5px] leading-[1.65] text-[#5F5C55]"
                    >
                      <p className="max-w-[66ch]">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
