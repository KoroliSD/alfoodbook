import Link from "next/link";
import { Locale } from "@/lib/types";
import { withLang } from "@/lib/platform";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-20 bg-[#070714] text-white">
      <div className="app-shell px-1 py-14">
        <div className="grid gap-10 rounded-[34px] border border-white/8 bg-[#090919] px-6 py-10 shadow-[0_30px_100px_rgba(0,0,0,0.45)] lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4f46ff] text-lg font-bold">
                A
              </div>
              <p className="display-font text-3xl font-semibold">Al Food Book</p>
            </div>
            <p className="mt-6 max-w-md text-4xl font-semibold leading-tight">
              {locale === "sq"
                ? "Keni nevoje per ndihme? Jemi ketu per ju."
                : "Need help getting started? We are here to help."}
            </p>
            <p className="mt-8 inline-block border-b border-white/30 pb-2 text-2xl text-white/90">
              support@alfoodbook.com
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">
              {locale === "sq" ? "Kompania" : "Company"}
            </p>
            <div className="mt-5 flex flex-col gap-3 text-lg text-white/90">
              <Link href={withLang("/", locale)}>{locale === "sq" ? "Kreu" : "Home"}</Link>
              <Link href={withLang("/pricing", locale)}>
                {locale === "sq" ? "Cmimet" : "Pricing"}
              </Link>
              <Link href={withLang("/consumer", locale)}>
                {locale === "sq" ? "Consumer" : "Consumer"}
              </Link>
              <a href="#">{locale === "sq" ? "Kontakt" : "Contact"}</a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">
              {locale === "sq" ? "Linqe te shpejta" : "Quick links"}
            </p>
            <div className="mt-5 flex flex-col gap-3 text-lg text-white/90">
              <a href="#">{locale === "sq" ? "Privatesia" : "Privacy Policy"}</a>
              <a href="#">{locale === "sq" ? "Kushtet" : "Terms & Conditions"}</a>
              <a href="#">{locale === "sq" ? "Sherbimet" : "Services"}</a>
              <a href="#">{locale === "sq" ? "Karakteristikat" : "Features"}</a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">
              {locale === "sq" ? "Social" : "Social"}
            </p>
            <div className="mt-5 flex flex-col gap-3 text-lg text-white/90">
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">TikTok</a>
              <a href="#">YouTube</a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            {locale === "sq"
              ? "Proudly powered by Al Food Book."
              : "Proudly powered by Al Food Book."}
          </p>
          <a
            href="#top"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4f46ff] text-lg font-semibold text-white"
          >
            ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
