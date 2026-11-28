import { ArrowLeft, Check, ChevronRight, CircleCheck, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { highlight } from "@/components/RichText";
import { ghostButton, primaryButton, serviceIconBox } from "@/components/styles";
import { Link } from "@/i18n/navigation";
import type { Service } from "@/lib/site";

/** Topo da página de serviço: trilha, título, CTAs e destaques. */
export function ServiceHero({ service }: Readonly<{ service: Service }>) {
  const { key, icon: Icon } = service;
  const t = useTranslations("ServicePage");
  const tServices = useTranslations("Services");

  const name = tServices(`items.${key}.title`);
  const highlights = tServices.raw(`items.${key}.features`) as string[];
  const guarantees = t.raw("guarantees") as string[];

  return (
    <section
      aria-labelledby="servico-titulo"
      className="bg-hero relative overflow-hidden pb-20 pt-32 sm:pt-36"
    >
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.9fr]">
        <div>
          <nav aria-label={t("breadcrumb.ariaLabel")}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/55">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="transition-colors hover:text-white">
                  {t("breadcrumb.home")}
                </Link>
                <ChevronRight className="size-3.5" aria-hidden />
              </li>
              <li className="flex items-center gap-1.5">
                <Link href="/#servicos" className="transition-colors hover:text-white">
                  {t("breadcrumb.services")}
                </Link>
                <ChevronRight className="size-3.5" aria-hidden />
              </li>
              <li aria-current="page" className="font-medium text-white/85">
                {name}
              </li>
            </ol>
          </nav>

          <span className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-white">
            <span className="grid size-7 place-items-center rounded-full bg-(--c) text-white">
              <Icon className="size-4" aria-hidden />
            </span>
            {name}
          </span>

          <h1
            id="servico-titulo"
            className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl"
          >
            {t.rich(`items.${key}.headline`, { highlight })}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/65">
            {t(`items.${key}.intro`)}
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
            <a href="#proposta" className={primaryButton}>
              <Send className="size-4" aria-hidden />
              {t("ctaPrimary")}
            </a>
            <Link href="/#servicos" className={ghostButton}>
              <ArrowLeft className="size-4" aria-hidden />
              {t("ctaSecondary")}
            </Link>
          </div>
        </div>

        <aside className="rounded-2xl border border-white/10 bg-white p-7 shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
          <h2 className="text-sm font-bold uppercase tracking-[0.1em] text-muted">
            {t("highlightsTitle")}
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 font-semibold text-fg">
                <span className={`size-8 rounded-lg ${serviceIconBox}`}>
                  <Check className="size-4" aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-7 border-t border-line pt-6 text-sm font-bold uppercase tracking-[0.1em] text-muted">
            {t("guaranteesTitle")}
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {guarantees.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm text-muted">
                <CircleCheck className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

/** Ocupa o espaço do topo enquanto o conteúdo do serviço chega na navegação. */
export function ServiceHeroPlaceholder() {
  return (
    <section aria-hidden className="bg-hero relative overflow-hidden pb-20 pt-32 sm:pt-36">
      <div className="bg-grid absolute inset-0" />
      <div className="relative mx-auto grid min-h-[26rem] max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="flex animate-pulse flex-col gap-5">
          <div className="h-4 w-48 rounded bg-white/10" />
          <div className="h-8 w-40 rounded-full bg-white/10" />
          <div className="h-12 w-full max-w-lg rounded-lg bg-white/15" />
          <div className="h-12 w-3/4 max-w-md rounded-lg bg-white/15" />
          <div className="h-5 w-full max-w-xl rounded bg-white/10" />
          <div className="h-5 w-2/3 max-w-md rounded bg-white/10" />
        </div>
        <div className="hidden h-80 animate-pulse rounded-2xl bg-white/10 lg:block" />
      </div>
    </section>
  );
}
