import { useTranslations } from "next-intl";
import { SectionHeader } from "./SectionHeader";
import { steps } from "@/lib/site";

export function Process() {
  const t = useTranslations("Process");

  return (
    <section
      id="como-funciona"
      aria-labelledby="processo-titulo"
      className="bg-ink py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          id="processo-titulo"
          tone="dark"
          title={t("title")}
          description={t("description")}
        />

        <ol className="grid border-t border-white/15 lg:grid-cols-5">
          {steps.map((step, i) => (
            <li
              key={step}
              className="flex gap-6 border-b border-white/15 py-7 lg:block lg:border-b-0 lg:border-l lg:px-6 lg:pb-0 lg:pt-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <span className="font-display text-4xl font-extrabold leading-none text-mark lg:text-5xl">
                {i + 1}
              </span>
              <div className="lg:mt-6">
                <h3 className="font-bold text-white">{t(`steps.${step}.title`)}</h3>
                <p className="mt-2 text-sm text-white/65">
                  {t(`steps.${step}.description`)}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <a
          href="#proposta"
          className="mt-14 inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-mark"
        >
          {t("cta")}
        </a>
      </div>
    </section>
  );
}
