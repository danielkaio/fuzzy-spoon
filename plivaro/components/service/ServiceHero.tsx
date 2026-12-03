import { ArrowLeft, Check, ChevronRight, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { highlight } from "@/components/RichText";
import { ghostButton, primaryButton } from "@/components/styles";
import { Link } from "@/i18n/navigation";
import type { Service } from "@/lib/site";

/** Topo da página de serviço: trilha, título, CTAs e destaques. */
export function ServiceHero({ service }: Readonly<{ service: Service }>) {
  const { key } = service;
  const t = useTranslations("ServicePage");
  const tServices = useTranslations("Services");

  const name = tServices(`items.${key}.title`);
  const highlights = tServices.raw(`items.${key}.features`) as string[];
  const guarantees = t.raw("guarantees") as string[];

  return (
    <section
      aria-labelledby="servico-titulo"
      className="bg-brand pb-20 pt-32 sm:pt-36"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.9fr]">
        <div>
          <nav aria-label={t("breadcrumb.ariaLabel")}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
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
              <li aria-current="page" className="font-medium text-white">
                {name}
              </li>
            </ol>
          </nav>

          <h1
            id="servico-titulo"
            className="mt-8 font-display text-4xl font-extrabold leading-[1.04] text-balance text-white sm:text-5xl"
          >
            {t.rich(`items.${key}.headline`, { highlight })}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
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

        <aside className="rounded-2xl bg-white p-7">
          <h2 className="text-sm font-semibold text-muted">{t("highlightsTitle")}</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 font-semibold text-fg">
                <Check className="size-4 shrink-0 text-brand" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <h2 className="mt-7 border-t border-line pt-6 text-sm font-semibold text-muted">
            {t("guaranteesTitle")}
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {guarantees.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-fg">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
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
    <section aria-hidden className="bg-brand pb-20 pt-32 sm:pt-36">
      <div className="mx-auto grid min-h-104 max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="flex animate-pulse flex-col gap-5">
          <div className="h-4 w-48 rounded bg-white/15" />
          <div className="h-12 w-full max-w-lg rounded-lg bg-white/20" />
          <div className="h-12 w-3/4 max-w-md rounded-lg bg-white/20" />
          <div className="h-5 w-full max-w-xl rounded bg-white/15" />
          <div className="h-5 w-2/3 max-w-md rounded bg-white/15" />
        </div>
        <div className="hidden h-80 animate-pulse rounded-2xl bg-white/15 lg:block" />
      </div>
    </section>
  );
}
