import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Process } from "@/components/Process";
import { ProposalSection } from "@/components/ProposalSection";
import { OtherServices } from "@/components/service/OtherServices";
import { ServiceBenefits, ServiceIncluded } from "@/components/service/ServiceDetails";
import { ServiceFaq } from "@/components/service/ServiceFaq";
import { ServiceHero, ServiceHeroPlaceholder } from "@/components/service/ServiceHero";
import { ServiceJsonLd } from "@/components/service/ServiceJsonLd";
import { alternates } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  findService,
  serviceHref,
  services,
  serviceStyle,
  site,
  type Service,
} from "@/lib/site";

// Todas as páginas de serviço são geradas no build; qualquer outro slug vira 404.
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/servicos/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = findService(slug);
  if (!hasLocale(routing.locales, locale) || !service) return {};

  const t = await getTranslations({ locale, namespace: "ServicePage" });
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });
  const title = t(`items.${service.key}.metaTitle`);
  const description = t(`items.${service.key}.metaDescription`);
  const links = alternates(locale, serviceHref(service));

  return {
    title,
    description,
    alternates: links,
    openGraph: {
      type: "website",
      locale: tMeta("ogLocale"),
      siteName: site.name,
      title,
      description,
      url: links.canonical,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

type Params = PageProps<"/[locale]/servicos/[slug]">["params"];

// `params` é dado da URL: lê-lo fora de <Suspense> amarraria o shell da rota
// (compartilhado por todos os serviços) a um único endereço e impediria a
// navegação instantânea. Por isso só os blocos específicos de cada serviço
// esperam `params`; o resto da página fica no shell.
export default function ServicePage({
  params,
}: PageProps<"/[locale]/servicos/[slug]">) {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Suspense fallback={<ServiceHeroPlaceholder />}>
          <ServiceTop params={params} />
        </Suspense>

        <Process />

        <Suspense>
          <ServiceBottom params={params} />
        </Suspense>

        <ProposalSection />
      </main>
      <Footer />
    </>
  );
}

async function resolveService(params: Params): Promise<Service> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();
  return service;
}

/** Topo, itens inclusos, benefícios e dados estruturados. */
async function ServiceTop({ params }: Readonly<{ params: Params }>) {
  const service = await resolveService(params);
  return (
    <div style={serviceStyle(service)}>
      <ServiceHero service={service} />
      <ServiceIncluded service={service} />
      <ServiceBenefits service={service} />
      <ServiceJsonLd service={service} />
    </div>
  );
}

/** Perguntas frequentes e links para os demais serviços. */
async function ServiceBottom({ params }: Readonly<{ params: Params }>) {
  const service = await resolveService(params);
  return (
    <>
      <ServiceFaq service={service} />
      <OtherServices current={service} />
    </>
  );
}
