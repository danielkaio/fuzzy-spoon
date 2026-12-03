import { ArrowRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "./SectionHeader";
import { Link } from "@/i18n/navigation";
import { serviceHref, services } from "@/lib/site";

export function Services() {
  const t = useTranslations("Services");

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          id="servicos-titulo"
          title={t("title")}
          description={t("description")}
        />

        <ul className="border-t border-line">
          {services.map((service) => {
            const { key, icon: Icon } = service;
            const title = t(`items.${key}.title`);
            return (
              <li
                key={key}
                className="group relative grid gap-x-10 gap-y-3 border-b border-line py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_auto] md:items-baseline"
              >
                <h3 className="flex items-center gap-3 font-display text-xl font-extrabold text-fg transition-colors group-hover:text-brand">
                  <Icon className="size-5 shrink-0 text-brand" aria-hidden />
                  {title}
                </h3>
                <div>
                  <p className="text-muted">{t(`items.${key}.description`)}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-fg">
                    {(t.raw(`items.${key}.features`) as string[]).map((item) => (
                      <li key={item} className="flex items-center gap-1.5">
                        <Check className="size-3.5 shrink-0 text-brand" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* O ::after estica o link pela linha inteira. */}
                <Link
                  href={serviceHref(service)}
                  aria-label={t("learnMoreAria", { service: title })}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand after:absolute after:inset-0"
                >
                  {t("learnMore")}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
