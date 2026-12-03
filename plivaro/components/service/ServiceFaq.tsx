import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/SectionHeader";
import type { Service } from "@/lib/site";

export type FaqItem = { question: string; answer: string };

/** Perguntas frequentes do serviço. */
export function ServiceFaq({ service }: Readonly<{ service: Service }>) {
  const t = useTranslations("ServicePage");
  const faq = t.raw(`items.${service.key}.faq`) as FaqItem[];

  return (
    <section aria-labelledby="faq-titulo" className="py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeader id="faq-titulo" title={t("faqTitle")} />
        <div className="border-t border-line">
          {faq.map(({ question, answer }) => (
            <details key={question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-fg transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="max-w-[65ch] pb-6 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
