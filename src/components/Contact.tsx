import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { BUSINESS } from '../data/projects';
import {
  buildWhatsAppUrl,
  formatEnquiryWhatsAppMessage,
  validateEnquiryForm,
  type EnquiryFormValues,
} from '../utils/ori';

const INITIAL_VALUES: EnquiryFormValues = {
  name: '',
  contact: '',
  businessType: '',
  message: '',
};

export default function Contact() {
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<
    Partial<Record<keyof EnquiryFormValues, string>>
  >({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedPreview, setPreparedPreview] = useState<string>('');

  const directWaUrl = buildWhatsAppUrl();

  const handleChange = (field: keyof EnquiryFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateEnquiryForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const formatted = formatEnquiryWhatsAppMessage(values);
    setPreparedPreview(formatted);
    setPreparedUrl(buildWhatsAppUrl(formatted));
    setErrors({});
  };

  const handleReset = () => {
    setPreparedUrl(null);
    setPreparedPreview('');
    setValues(INITIAL_VALUES);
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="on-dark relative overflow-hidden border-b border-[#2E2E2E] bg-[#101010] py-20 text-[#FAF8F3] md:py-28 lg:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: primary WhatsApp conversion path */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#8FA8FF]">
              Start a conversation
            </p>
            <h2 className="mt-3 font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.015em] text-[#FAF8F3] md:text-[48px]">
              Let’s talk about your website.
            </h2>
            <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.6] text-[#ADA9A0]">
              Whether you need a brand-new site, want to replace an outdated
              one, or simply have questions about hosting and upkeep, send a
              quick message on WhatsApp or prepare your details alongside.
            </p>

            {/* Primary WhatsApp CTA — Ink/Paper inverted style per brand.md §8 */}
            <div className="mt-8">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[54px] w-full items-center justify-center gap-2.5 rounded-[6px] bg-[#FAF8F3] px-7 text-[16px] font-semibold tracking-[0.01em] text-[#161616] transition-colors duration-150 hover:bg-[#E9E5DC] active:scale-[0.99] sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-8 space-y-4 border-t border-[#2E2E2E] pt-6 text-[15px]">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#ADA9A0]">
                  WhatsApp number
                </p>
                <p className="mt-1 font-display text-[22px] font-medium tracking-[0.01em] text-[#FAF8F3] tabular-nums">
                  {BUSINESS.whatsappDisplay}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#ADA9A0]">
                  Pricing
                </p>
                <p className="mt-1 text-[#ADA9A0]">
                  <a
                    href="#pricing"
                    className="underline underline-offset-4 decoration-[#2E2E2E] transition-colors hover:text-[#FAF8F3] hover:decoration-[#8FA8FF]"
                  >
                    R700 once-off Starter Website
                  </a>{' '}
                  · Optional Website Care at R150/month.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#ADA9A0]">
                  Direct contact
                </p>
                <p className="mt-1 text-[#ADA9A0]">
                  {BUSINESS.owner} · {BUSINESS.location}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: compact 4-field WhatsApp enquiry builder */}
          <div className="lg:col-span-7">
            <div className="rounded-[10px] border border-[#2E2E2E] bg-[#1C1C1C] p-6 md:p-8 lg:p-10">
              {preparedUrl ? (
                <div className="space-y-6" data-testid="enquiry-prepared">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#8FA8FF]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-[24px] font-medium text-[#FAF8F3]">
                        Your enquiry is ready to send
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[#ADA9A0]">
                        Because this site does not use a background email
                        server, nothing has been sent yet. Tap below to open
                        WhatsApp with your message prefilled.
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-[6px] border border-[#2E2E2E] bg-[#101010] p-4 font-sans text-[14px] leading-[1.6] text-[#FAF8F3]">
                    {preparedPreview}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#FAF8F3] px-6 text-[15px] font-semibold text-[#161616] transition-colors hover:bg-[#E9E5DC]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-[#2E2E2E] bg-transparent px-5 text-[15px] font-medium text-[#FAF8F3] transition-colors hover:bg-[#2B2B2B]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Edit details</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#2E2E2E] pb-4">
                    <h3 className="font-display text-[24px] font-medium text-[#FAF8F3]">
                      Prepare your enquiry
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.55] text-[#ADA9A0]">
                      Fill in four quick fields and we’ll format a ready-to-send
                      WhatsApp message for {BUSINESS.whatsappDisplay}.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block text-[14px] font-medium text-[#FAF8F3]"
                      >
                        Your name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="e.g. Thabo Mokoena"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'enquiry-name-error' : undefined
                        }
                        className={`h-[52px] w-full rounded-[6px] border bg-[#101010] px-4 text-[16px] text-[#FAF8F3] placeholder:text-[#7A776F] transition-colors ${
                          errors.name ? 'border-[#E06C65]' : 'border-[#2E2E2E]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="enquiry-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#F2A6A2]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-contact"
                        className="mb-1.5 block text-[14px] font-medium text-[#FAF8F3]"
                      >
                        Phone or email
                      </label>
                      <input
                        id="enquiry-contact"
                        type="text"
                        inputMode="text"
                        autoComplete="tel"
                        value={values.contact}
                        onChange={(e) => handleChange('contact', e.target.value)}
                        placeholder="e.g. 082 555 0147"
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={
                          errors.contact ? 'enquiry-contact-error' : undefined
                        }
                        className={`h-[52px] w-full rounded-[6px] border bg-[#101010] px-4 text-[16px] text-[#FAF8F3] placeholder:text-[#7A776F] transition-colors ${
                          errors.contact ? 'border-[#E06C65]' : 'border-[#2E2E2E]'
                        }`}
                      />
                      {errors.contact && (
                        <p
                          id="enquiry-contact-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#F2A6A2]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.contact}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-business"
                      className="mb-1.5 block text-[14px] font-medium text-[#FAF8F3]"
                    >
                      Business type
                    </label>
                    <input
                      id="enquiry-business"
                      type="text"
                      value={values.businessType}
                      onChange={(e) =>
                        handleChange('businessType', e.target.value)
                      }
                      placeholder="e.g. Salon, café, mechanic, contractor"
                      aria-invalid={Boolean(errors.businessType)}
                      aria-describedby={
                        errors.businessType
                          ? 'enquiry-business-error'
                          : undefined
                      }
                      className={`h-[52px] w-full rounded-[6px] border bg-[#101010] px-4 text-[16px] text-[#FAF8F3] placeholder:text-[#7A776F] transition-colors ${
                        errors.businessType
                          ? 'border-[#E06C65]'
                          : 'border-[#2E2E2E]'
                      }`}
                    />
                    {errors.businessType && (
                      <p
                        id="enquiry-business-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#F2A6A2]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.businessType}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="mb-1.5 block text-[14px] font-medium text-[#FAF8F3]"
                    >
                      What do you need?
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={3}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us briefly what your business offers and what you'd like the website to help with."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'enquiry-message-error' : undefined
                      }
                      className={`w-full rounded-[6px] border bg-[#101010] px-4 py-3 text-[16px] leading-[1.5] text-[#FAF8F3] placeholder:text-[#7A776F] transition-colors ${
                        errors.message ? 'border-[#E06C65]' : 'border-[#2E2E2E]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="enquiry-message-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#F2A6A2]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[6px] border border-[#FAF8F3] bg-transparent px-6 text-[16px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#FAF8F3] hover:text-[#161616] sm:w-auto"
                    >
                      <span>Prepare WhatsApp message</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
