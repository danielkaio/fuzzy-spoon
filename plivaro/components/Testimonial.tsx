import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "./SectionHeader";
import { testimonial } from "@/lib/site";

export function Testimonial() {
  const t = useTranslations("Testimonial");

  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-titulo"
      className="py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          id="depoimentos-titulo"
          title={t("title")}
          description={t("description")}
        />

        <figure className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
          <blockquote className="relative max-w-[62ch] space-y-5 text-lg leading-8 text-fg sm:text-xl sm:leading-9">
            <span
              aria-hidden
              className="absolute -left-1 -top-12 font-display text-8xl font-extrabold leading-none text-brand"
            >
              “
            </span>
            {(t.raw("paragraphs") as string[]).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </blockquote>

          <figcaption className="flex items-center gap-4 border-t border-line pt-6 lg:flex-col lg:items-start lg:self-start lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1">
            <span className="grid size-13 shrink-0 place-items-center rounded-full bg-ink font-bold text-white">
              {testimonial.initials}
            </span>
            <span>
              <strong className="block text-fg">{testimonial.author}</strong>
              <span className="block text-sm text-muted">{t("role")}</span>
              <span
                className="mt-2 flex gap-0.5 text-gold"
                role="img"
                aria-label={t("rating")}
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-4 fill-current" aria-hidden />
                ))}
              </span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
