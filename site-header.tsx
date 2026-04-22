"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "@/components/language-switcher";
import { siteText, t } from "@/lib/dictionary";
import { Locale } from "@/lib/types";
import { withLang } from "@/lib/platform";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  const links = [
    { href: "/", label: t(locale, siteText.nav.home) },
    { href: "/consumer", label: t(locale, siteText.nav.consumer) },
    { href: "/pricing", label: t(locale, siteText.nav.pricing) },
    { href: "/dashboard/admin", label: t(locale, siteText.nav.admin) },
  ];

  return (
    <header className="app-shell pt-6">
      <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-[28px] px-5 py-4">
        <Link href={withLang("/", locale)} className="flex items-center gap-3">
          <div className="display-font flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand)] text-lg font-bold text-white">
            AR
          </div>
          <div>
            <p className="display-font text-xl font-semibold">AlbaRoute Food</p>
            <p className="text-sm text-[var(--muted)]">{t(locale, siteText.brandTagline)}</p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-2">
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={withLang(link.href, locale)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  active ? "bg-[#1e1f25] text-white" : "bg-white/70 text-[var(--muted)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <LanguageSwitcher locale={locale} />
      </div>
    </header>
  );
}
