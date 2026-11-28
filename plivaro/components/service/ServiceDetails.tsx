import { Check, CircleCheck, Target } from "lucide-react";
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
        <SectionHeader
          id="incluso-titulo"
          label={t("includedLabel")}
          title={t("includedTitle")}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {included.map((item) => (
            <li
              key={item}
              className="reveal flex gap-3 rounded-2xl border border-line bg-white p-5 text-[0.95rem] font-medium text-fg"
            >
              <Check className="mt-0.5 size-5 shrink-0 text-(--c)" aria-hidden />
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
        <SectionHeader
          id="beneficios-titulo"
          label={t("benefitsLabel")}
          title={t("benefitsTitle")}
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {benefits.map(({ title, text }, i) => (
            <li key={title} className="reveal rounded-2xl border border-line bg-white p-7">
              <span className="text-sm font-extrabold text-(--c)">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-bold text-fg">{title}</h3>
              <p className="mt-2.5 text-[0.92rem] text-muted">{text}</p>
            </li>
          ))}
        </ul>

        <div className="reveal mt-6 rounded-2xl border border-line bg-white p-7 sm:p-8">
          <h3 className="flex items-center gap-2.5 text-lg font-bold text-fg">
            <Target className="size-5 text-(--c)" aria-hidden />
            {t("idealForTitle")}
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {idealFor.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-muted">
                <CircleCheck className="size-4 shrink-0 text-teal" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
