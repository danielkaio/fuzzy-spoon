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
        <SectionHeader id="faq-titulo" label={t("faqLabel")} title={t("faqTitle")} />
        <div className="flex flex-col gap-3">
          {faq.map(({ question, answer }) => (
            <details
              key={question}
              className="reveal group rounded-2xl border border-line bg-white open:border-brand/25 open:shadow-[0_12px_40px_rgba(108,99,255,0.10)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold text-fg [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="px-6 pb-6 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
