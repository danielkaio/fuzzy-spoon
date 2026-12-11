import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { site } from "@/lib/site";

/** Botão fixo no canto da tela que abre uma conversa no WhatsApp. */
export function WhatsAppButton() {
  const t = useTranslations("WhatsApp");
  if (!site.whatsapp) return null;

  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t("message"))}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("label")}
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 font-semibold text-ink shadow-lg shadow-black/20 transition-[transform,box-shadow] hover:shadow-xl motion-safe:hover:-translate-y-0.5 sm:bottom-6 sm:right-6 print:hidden"
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden />
      WhatsApp
    </a>
  );
}
