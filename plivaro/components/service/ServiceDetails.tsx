import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/SectionHeader";
import type { Service } from "@/lib/site";

type Benefit = { title: string; text: string };

/** O que está incluso no serviço. */
export function ServiceIncluded({ service }: Readonly<{ service: Service }>) {
  const t = useTranslations("ServicePage");
  const included = t.raw(`items.${service.key}.included`) as string[];

  return (
    <section aria-labelledby="incluso-titulo" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader id="incluso-titulo" title={t("includedTitle")} />
        <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-12">
          {included.map((item) => (
            <li
              key={item}
              className="flex gap-3 border-b border-line py-4 font-medium text-fg"
            >
              <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Benefícios do serviço e para quem ele é indicado. */
export function ServiceBenefits({ service }: Readonly<{ service: Service }>) {
  const t = useTranslations("ServicePage");
  const benefits = t.raw(`items.${service.key}.benefits`) as Benefit[];
  const idealFor = t.raw(`items.${service.key}.idealFor`) as string[];

  return (
    <section aria-labelledby="beneficios-titulo" className="bg-surface py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader id="beneficios-titulo" title={t("benefitsTitle")} />
        <ul className="grid gap-10 md:grid-cols-3">
          {benefits.map(({ title, text }) => (
            <li key={title} className="border-t-2 border-ink pt-5">
              <h3 className="font-display text-lg font-extrabold text-fg">{title}</h3>
              <p className="mt-2.5 text-muted">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-2xl bg-white p-7 sm:p-8">
          <h3 className="font-display text-lg font-extrabold text-fg">
            {t("idealForTitle")}
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {idealFor.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-fg">
                <Check className="size-4 shrink-0 text-brand" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
