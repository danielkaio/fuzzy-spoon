"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "@/i18n/navigation";
import { site } from "@/lib/site";

type WhatsAppButtonProps = {
  label: string;
  /** Mensagem da home e das páginas que não são de serviço. */
  message: string;
  /** Mensagem de cada página de serviço, pelo slug: já diz o assunto da conversa. */
  serviceMessages: Record<string, string>;
};

const SERVICE_PATH = /^\/servicos\/([^/]+)/;

/** Botão fixo no canto da tela que abre uma conversa no WhatsApp. */
export function WhatsAppButton({
  label,
  message,
  serviceMessages,
}: Readonly<WhatsAppButtonProps>) {
  const pathname = usePathname();
  if (!site.whatsapp) return null;

  const slug = SERVICE_PATH.exec(pathname)?.[1];
  const text = (slug && serviceMessages[slug]) || message;
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

  // Abre em outra aba, então a página continua aberta para o gtag enviar.
  const track = () => {
    window.gtag?.("event", "whatsapp_click", {
      page_path: pathname,
      service: slug ?? "none",
    });
    if (site.googleAdsWhatsAppLabel) {
      window.gtag?.("event", "conversion", {
        send_to: `${site.googleAdsId}/${site.googleAdsWhatsAppLabel}`,
      });
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={track}
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 font-semibold text-ink shadow-lg shadow-black/20 transition-[transform,box-shadow] hover:shadow-xl motion-safe:hover:-translate-y-0.5 sm:bottom-6 sm:right-6 print:hidden"
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden />
      WhatsApp
    </a>
  );
}
