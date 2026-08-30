import { MessageCircle } from "lucide-react";
import { buildGenericOrderLink } from "../utils/whatsapp";

export default function WhatsAppFloat() {
  return (
    <a
      href={buildGenericOrderLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir por WhatsApp"
      className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-leaf text-cream shadow-lg hover:bg-leaf-dark transition-colors animate-[pulse-soft_2.8s_ease-in-out_infinite]"
    >
      <MessageCircle size={28} strokeWidth={2} fill="currentColor" className="text-cream" />
      <span className="sr-only">Pedir por WhatsApp</span>
      <style>{`
        @keyframes pulse-soft {
          0%, 100% { box-shadow: 0 0 0 0 rgba(47,82,51,0.35); }
          50% { box-shadow: 0 0 0 10px rgba(47,82,51,0); }
        }
      `}</style>
    </a>
  );
}
