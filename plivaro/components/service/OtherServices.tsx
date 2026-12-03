import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/SectionHeader";
import { Link } from "@/i18n/navigation";
import { serviceHref, services, type Service } from "@/lib/site";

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
          title={t("othersTitle")}
          description={t("othersDescription")}
        />
        <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
          {others.map((other) => (
            <li key={other.key}>
              <Link
                href={serviceHref(other)}
                className="group flex h-full flex-col border-b border-line py-6"
              >
                <span className="flex items-center justify-between gap-3 font-display text-lg font-extrabold text-fg transition-colors group-hover:text-brand">
                  {tServices(`items.${other.key}.title`)}
                  <ArrowRight
                    className="size-4 shrink-0 text-brand transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
                <span className="mt-2 text-sm text-muted">
                  {tServices(`items.${other.key}.description`)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
