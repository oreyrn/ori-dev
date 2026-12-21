import { MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/ori';

export default function MobileStickyBar() {
  const waUrl = buildWhatsAppUrl();

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-stretch border-t border-[#DDD8CC] bg-[#FAF8F3]/95 backdrop-blur-sm md:hidden"
      aria-label="Quick contact actions"
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 bg-[#161616] text-[15px] font-semibold text-[#FAF8F3] active:bg-[#2B2B2B]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href="#contact"
        className="flex flex-1 items-center justify-center gap-2 bg-[#FAF8F3] text-[15px] font-semibold text-[#161616] active:bg-[#F0EDE6]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>Enquire</span>
      </a>
    </div>
  );
}
