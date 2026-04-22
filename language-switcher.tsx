"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Locale } from "@/lib/types";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const buildHref = (nextLocale: Locale) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("lang", nextLocale);
    return `${pathname}?${params.toString()}`;
  };

  return (
    <div className="flex items-center rounded-full border border-white/18 bg-white p-1 shadow-sm">
      {(["en", "sq"] as Locale[]).map((item) => (
        <Link
          key={item}
          href={buildHref(item)}
          className={`rounded-full px-3 py-2 text-sm font-semibold ${
            item === locale ? "bg-[#1e1f25] text-white" : "text-[#7b736c]"
          }`}
        >
          {item.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
