import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/SectionHeader";
import { hoverCard, serviceIconBox } from "@/components/styles";
import { Link } from "@/i18n/navigation";
import { serviceHref, services, serviceStyle, type Service } from "@/lib/site";

/** Links para os demais serviços. */
export function OtherServices({ current }: Readonly<{ current: Service }>) {
  const t = useTranslations("ServicePage");
  const tServices = useTranslations("Services");
  const others = services.filter((s) => s.key !== current.key);

  return (
    <section aria-labelledby="outros-titulo" className="border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          id="outros-titulo"
          label={t("othersLabel")}
          title={t("othersTitle")}
          description={t("othersDescription")}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((other) => {
            const Icon = other.icon;
            return (
              <li key={other.key} className="reveal">
                <Link
                  href={serviceHref(other)}
                  style={serviceStyle(other)}
                  className={`group flex h-full flex-col p-6 hover:-translate-y-1 ${hoverCard}`}
                >
                  <span className={`size-11 rounded-xl ${serviceIconBox}`}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="mt-4 font-bold text-fg">
                    {tServices(`items.${other.key}.title`)}
                  </span>
                  <span className="mb-4 mt-2 text-sm text-muted">
                    {tServices(`items.${other.key}.description`)}
                  </span>
                  <ArrowRight
                    className="mt-auto size-4 self-end text-(--c) transition-transform group-hover:translate-x-1"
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
