import { Clock, HandCoins, Headset, Mail, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProposalForm } from "./ProposalForm";
import { highlight } from "./RichText";
import { site } from "@/lib/site";

const trustItems = [
  { icon: ShieldCheck, key: "security" },
  { icon: Clock, key: "answer" },
  { icon: HandCoins, key: "noCommitment" },
  { icon: Headset, key: "humanSupport" },
] as const;

export function ProposalSection() {
  const t = useTranslations("Proposal");

  return (
    <section
      id="proposta"
      aria-labelledby="proposta-titulo"
      className="bg-surface py-24 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <h2
            id="proposta-titulo"
            className="font-display text-3xl font-extrabold leading-[1.05] text-balance text-fg sm:text-[2.6rem]"
          >
            {t.rich("title", { highlight })}
          </h2>
          <p className="mt-5 text-lg text-muted">{t("description")}</p>

          <ul className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
            {trustItems.map(({ icon: Icon, key }) => (
              <li key={key} className="flex items-center gap-3 text-fg">
                <Icon className="size-5 shrink-0 text-brand" aria-hidden />
                {t(`trust.${key}`)}
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-line pt-6">
            <p className="text-sm text-muted">{t("emailPrompt")}</p>
            <a
              href={`mailto:${site.contactEmail}`}
              className="mt-1 inline-flex items-center gap-2 break-all font-semibold text-brand hover:underline"
            >
              <Mail className="size-4 shrink-0" aria-hidden />
              {site.contactEmail}
            </a>
          </div>
        </div>

        <ProposalForm />
      </div>
    </section>
  );
}
