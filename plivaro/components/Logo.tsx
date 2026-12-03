import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";

export function Logo({ className = "" }: Readonly<{ className?: string }>) {
  const t = useTranslations("Logo");
  return (
    <Link
      href="/"
      className={`inline-flex items-baseline gap-1 font-display text-xl font-extrabold text-white ${className}`}
      aria-label={t("ariaLabel")}
    >
      {site.name}
      <span aria-hidden className="size-2 rounded-xs bg-mark" />
    </Link>
  );
}
