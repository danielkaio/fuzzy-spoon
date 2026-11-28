import { ArrowRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "./SectionHeader";
import { hoverCard, serviceIconBox } from "./styles";
import { Link } from "@/i18n/navigation";
import { serviceHref, services, serviceStyle } from "@/lib/site";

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
          label={t("label")}
          title={t("title")}
          description={t("description")}
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const { key, icon: Icon } = service;
            const title = t(`items.${key}.title`);
            return (
              <li
                key={key}
                style={serviceStyle(service)}
                className={`reveal group relative flex flex-col p-7 hover:-translate-y-1.5 ${hoverCard}`}
              >
                <div
                  className={`mb-5 size-12 rounded-xl transition-transform group-hover:scale-110 ${serviceIconBox}`}
                >
                  <Icon className="size-6" aria-hidden />
                </div>
                <h3 className="text-lg font-bold text-fg">{title}</h3>
                <p className="mt-2.5 text-[0.92rem] text-muted">
                  {t(`items.${key}.description`)}
                </p>
                <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-5">
                  {(t.raw(`items.${key}.features`) as string[]).map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted"
                    >
                      <Check className="size-4 shrink-0 text-teal" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                {/* O ::after estica o link por todo o card. */}
                <Link
                  href={serviceHref(service)}
                  aria-label={t("learnMoreAria", { service: title })}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-(--c) after:absolute after:inset-0 after:rounded-2xl"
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
