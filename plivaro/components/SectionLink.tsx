"use client";

import type { ComponentProps, MouseEvent } from "react";
import { Link, usePathname } from "@/i18n/navigation";

/**
 * Link para uma seção (ex.: "/#servicos").
 *
 * Se a URL já termina nesse mesmo #hash, o roteador do Next não vê mudança e
 * não rola: quem voltou ao topo e clica de novo fica parado. Nesse caso
 * rolamos até a seção aqui mesmo; nos outros, o Link segue normal.
 */
export function SectionLink({
  href,
  onClick,
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const [path, id] = href.split("#");
    if (e.defaultPrevented || !id || (path || "/") !== pathname) return;
    if (window.location.hash !== `#${id}`) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView();
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
