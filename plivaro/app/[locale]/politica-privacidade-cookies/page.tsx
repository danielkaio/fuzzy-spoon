import type { Metadata } from "next";
import { ArrowLeft, Calendar, CircleCheck, ShieldCheck } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Eyebrow } from "@/components/SectionHeader";
import { ghostButton } from "@/components/styles";
import { alternates, Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/politica-privacidade-cookies">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Privacy" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: alternates(locale, "/politica-privacidade-cookies"),
  };
}

/** `id` é a âncora na URL (linkada pelo rodapé e pelo formulário). */
const sections = [
  { id: "privacidade", key: "privacy" },
  { id: "cookies", key: "cookies" },
  { id: "direitos", key: "rights" },
  { id: "contato", key: "contact" },
] as const;

export default async function PrivacyPolicyPage() {
  const t = await getTranslations("Privacy");
  const list = (key: Parameters<typeof t.raw>[0]) => t.raw(key) as string[];

  return (
    <>
      <Header variant="legal" />
      <main id="conteudo" className="bg-linear-to-b from-surface to-white">
        <section className="bg-hero relative overflow-hidden pb-14 pt-32 sm:pt-36">
          <div className="relative mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[1.35fr_0.85fr]">
            <div>
              <Eyebrow tone="dark">{t("eyebrow")}</Eyebrow>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
                {t("title")}
              </h1>
              <p className="mt-5 max-w-2xl text-white/70">{t("intro")}</p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="size-4" aria-hidden />
                  {t("updated")}
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="size-4" aria-hidden />
                  {t("commitment")}
                </span>
              </div>
              <Link href="/" className={`mt-7 ${ghostButton}`}>
                <ArrowLeft className="size-4" aria-hidden />
                {t("back")}
              </Link>
            </div>

            <nav
              aria-label={t("tocTitle")}
              className="rounded-2xl border border-line/80 bg-white/95 p-7 shadow-2xl shadow-ink/20"
            >
              <h2 className="mb-3.5 font-bold text-fg">{t("tocTitle")}</h2>
              <ul className="flex flex-col gap-2">
                {sections.map(({ id, key }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="block rounded-xl border border-transparent bg-surface px-3 py-2.5 text-fg transition hover:translate-x-0.5 hover:border-brand/20"
                    >
                      {t(`toc.${key}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl items-start gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="flex flex-col gap-6">
            <Article id="privacidade" title={t("privacy.title")}>
              <p>{t("privacy.p1")}</p>
              <p className="rounded-2xl border border-brand/15 bg-brand/[0.07] px-5 py-4 text-fg">
                {t("privacy.highlight")}
              </p>

              <h3>{t("privacy.collectionTitle")}</h3>
              <BulletList items={list("privacy.collection")} />

              <h3>{t("privacy.useTitle")}</h3>
              <BulletList items={list("privacy.use")} />

              <h3>{t("privacy.sharingTitle")}</h3>
              <p>{t("privacy.sharing")}</p>

              <h3>{t("privacy.securityTitle")}</h3>
              <p>{t("privacy.security")}</p>
            </Article>

            <Article id="cookies" title={t("cookies.title")}>
              <p>{t("cookies.p1")}</p>

              <h3>{t("cookies.typesTitle")}</h3>
              <ul>
                {(t.raw("cookies.types") as { term: string; text: string }[]).map(
                  ({ term, text }) => (
                    <li key={term}>
                      <strong>{term}</strong> {text}
                    </li>
                  ),
                )}
              </ul>

              <h3>{t("cookies.thirdPartyTitle")}</h3>
              <p>{t("cookies.thirdParty")}</p>

              <h3>{t("cookies.manageTitle")}</h3>
              <p>{t("cookies.manage")}</p>
            </Article>

            <Article id="direitos" title={t("rights.title")}>
              <p>{t("rights.p1")}</p>
              <BulletList items={list("rights.list")} />
            </Article>

            <Article id="contato" title={t("contact.title")}>
              <p>
                {t.rich("contact.p1", { email: privacyEmailLink })}
              </p>
              <p>{t("contact.p2")}</p>
            </Article>
          </div>

          <aside className="rounded-2xl border border-line bg-white p-7 shadow-xl shadow-ink/5 lg:sticky lg:top-24">
            <h2 className="mb-3.5 font-bold text-fg">{t("summaryTitle")}</h2>
            <ul className="flex flex-col gap-3">
              {list("summary").map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-muted">
                  <CircleCheck className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </main>
      <Footer compact />
    </>
  );
}

/** <email></email> do texto de contato. */
function privacyEmailLink() {
  return (
    <a
      href={`mailto:${site.privacyEmail}`}
      className="font-semibold text-brand-dark hover:underline"
    >
      {site.privacyEmail}
    </a>
  );
}

function BulletList({ items }: Readonly<{ items: string[] }>) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Article({
  id,
  title,
  children,
}: Readonly<{
  id: string;
  title: string;
  children: React.ReactNode;
}>) {
  return (
    <article
      id={id}
      className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 text-muted shadow-[0_8px_28px_rgba(15,15,35,0.05)] sm:p-8 [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-bold [&_h3]:text-fg [&_li]:pl-1 [&_p]:mb-4 [&_strong]:text-fg [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5"
    >
      <h2 className="mb-4 text-2xl font-bold text-fg">{title}</h2>
      {children}
    </article>
  );
}
