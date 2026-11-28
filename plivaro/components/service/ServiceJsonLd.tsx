import { useLocale, useTranslations } from "next-intl";
import { JsonLd } from "@/components/JsonLd";
import { getPathname } from "@/i18n/navigation";
import { SITE_URL, serviceHref, site, type Service } from "@/lib/site";
import type { FaqItem } from "./ServiceFaq";

/** Service, BreadcrumbList e FAQPage (schema.org) da página de serviço. */
export function ServiceJsonLd({ service }: Readonly<{ service: Service }>) {
  const { key } = service;
  const locale = useLocale();
  const t = useTranslations("ServicePage");
  const tServices = useTranslations("Services");

  const name = tServices(`items.${key}.title`);
  const faq = t.raw(`items.${key}.faq`) as FaqItem[];
  const url = (href: string) => SITE_URL + getPathname({ locale, href });

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            name,
            description: t(`items.${key}.metaDescription`),
            url: url(serviceHref(service)),
            areaServed: "BR",
            provider: {
              "@type": "ProfessionalService",
              name: site.name,
              url: url("/"),
              email: site.contactEmail,
            },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { name: t("breadcrumb.home"), item: url("/") },
              { name: t("breadcrumb.services"), item: url("/#servicos") },
              { name, item: url(serviceHref(service)) },
            ].map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
          },
          {
            "@type": "FAQPage",
            mainEntity: faq.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
        ],
      }}
    />
  );
}
