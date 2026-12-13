"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { SectionLink } from "./SectionLink";
import { Logo } from "./Logo";
import { navLinks } from "@/lib/site";

type HeaderProps = {
  /** Na página legal mostramos só o botão de voltar. */
  variant?: "home" | "legal";
};

export function Header({ variant = "home" }: Readonly<HeaderProps>) {
  const t = useTranslations("Header");
  const tNav = useTranslations("Nav");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-100 transition-[background-color,padding] duration-300 ${
        solid ? "bg-ink py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 sm:gap-6 sm:px-6 lg:gap-8">
        <Logo className="mr-auto" />

        {variant === "home" ? (
          <>
            <nav aria-label={t("mainNav")} className="hidden lg:block">
              <ul className="flex gap-7">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <SectionLink
                      href={link.href}
                      className="text-sm font-medium text-white/75 transition-colors hover:text-white"
                    >
                      {tNav(link.key)}
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </nav>
            <LocaleSwitcher />
            <SectionLink
              href="/#proposta"
              className="hidden rounded-xl bg-mark px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-mark-dark sm:inline-flex"
            >
              {t("cta")}
            </SectionLink>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-lg text-white hover:bg-white/10 lg:hidden"
              aria-label={open ? t("closeMenu") : t("openMenu")}
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </>
        ) : (
          <>
            <LocaleSwitcher />
            <Link
              href="/"
              className="inline-flex rounded-xl bg-mark px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-mark-dark"
            >
              {t("backToSite")}
            </Link>
          </>
        )}
      </div>

      {variant === "home" && open && (
        <nav
          id="menu-mobile"
          aria-label={t("mobileNav")}
          className="border-t border-white/10 lg:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <SectionLink
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 font-medium text-white/85 hover:bg-white/5 hover:text-white"
                >
                  {tNav(link.key)}
                </SectionLink>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <SectionLink
                href="/#proposta"
                onClick={() => setOpen(false)}
                className="flex justify-center rounded-xl bg-mark px-5 py-3 font-semibold text-ink"
              >
                {t("cta")}
              </SectionLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
