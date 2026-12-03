import { ArrowRight, Check, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { highlight } from "./RichText";
import { ghostButton, primaryButton } from "./styles";

/** <br></br> do título: só quebra a linha a partir do breakpoint sm. */
const lineBreak = () => <br className="hidden sm:block" />;

const guarantees = ["contract", "delivery", "support"] as const;

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      aria-labelledby="hero-titulo"
      className="flex min-h-[90svh] items-center bg-brand pb-20 pt-36"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h1
          id="hero-titulo"
          className="font-display text-[2.4rem] font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-[4.25rem]"
        >
          {t.rich("title", { br: lineBreak, highlight })}
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-white/80 sm:text-xl">
          {t("subtitle")}
        </p>

        <div className="mt-10 flex flex-col gap-3.5 sm:flex-row">
          <a href="#proposta" className={primaryButton}>
            <Send className="size-4" aria-hidden />
            {t("ctaPrimary")}
          </a>
          <a href="#como-funciona" className={`group ${ghostButton}`}>
            {t("ctaSecondary")}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </a>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/20 pt-6 text-white/85">
          {guarantees.map((g) => (
            <li key={g} className="flex items-center gap-2">
              <Check className="size-4 text-mark" aria-hidden />
              {t(`guarantees.${g}`)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
