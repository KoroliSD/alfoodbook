import Image from "next/image";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SiteFooter } from "@/components/site-footer";
import { foodPosts, restaurants } from "@/lib/mock-data";
import {
  formatCurrency,
  getLocale,
  getPinnedPosts,
  getPromotedPosts,
  pickText,
  searchPosts,
  withLang,
} from "@/lib/platform";

function HeaderIcon({ kind }: { kind: "login" | "register" | "cart" }) {
  if (kind === "login") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M15 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" />
        <path d="M10 17l5-5-5-5" />
        <path d="M15 12H4" />
      </svg>
    );
  }

  if (kind === "register") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M15 19a4 4 0 0 0-8 0" />
        <circle cx="11" cy="9" r="4" />
        <path d="M19 8v6" />
        <path d="M16 11h6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M3 4h2l2.1 10.2a1 1 0 0 0 1 .8H18a1 1 0 0 0 1-.8L21 8H8" />
    </svg>
  );
}

const heroDishImages = [
  "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80",
];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; q?: string; city?: string }>;
}) {
  const params = await searchParams;
  const locale = getLocale(params.lang);
  const search = params.q ?? "";
  const city = params.city ?? "";
  const promotedPosts = getPromotedPosts(foodPosts).slice(0, 10);
  const pinnedPosts = getPinnedPosts(foodPosts).slice(0, 20);
  const latestPosts = searchPosts(foodPosts, restaurants, search).filter((post) =>
    city ? post.city.toLowerCase() === city.toLowerCase() : true,
  );

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Restaurants", href: "/#latest-posts" },
    { label: "Menus", href: "/#latest-posts" },
    { label: "How It Works", href: "/consumer" },
    { label: "Pricing", href: "/pricing" },
    { label: "About Us", href: "/#footer" },
    { label: "Contact", href: "/#footer" },
  ];

  const actionItems = [
    { label: locale === "sq" ? "Hyr" : "Login", href: "/consumer", kind: "login" as const },
    { label: locale === "sq" ? "Regjistrohu" : "Register", href: "/pricing", kind: "register" as const },
    { label: locale === "sq" ? "Shporta" : "Cart", href: "/consumer", kind: "cart" as const },
  ];

  return (
    <main id="top" className="grain overflow-x-hidden pb-0">
      <section className="relative pb-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(8,8,8,0.38), rgba(8,8,8,0.48)), url('/branding/header.png')",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/22 to-black/40" />

        <div className="app-shell relative z-10 pt-6 text-white">
          <div className="grid gap-4 xl:grid-cols-[260px_1fr] xl:items-start">
            <Link
              href={withLang("/", locale)}
              className="flex items-center gap-3 self-start xl:pt-3"
            >
              <Image
                src="/branding/alfoodbook-logo.png"
                alt="Al Food Book"
                width={76}
                height={76}
                className="h-[76px] w-[76px] rounded-[8px] object-cover"
              />
              <div className="min-w-0">
                <p className="display-font text-[1.75rem] leading-none font-semibold xl:text-[1.35rem]">
                  <span className="text-[#ff3131]">Al</span>{" "}
                  <span className="text-white">FOOD</span>{" "}
                  <span className="text-[#d7ff3b]">BOOK</span>
                </p>
                <p className="mt-2 whitespace-nowrap text-sm text-white/84">
                  Restaurant booking in Albania
                </p>
              </div>
            </Link>

            <header className="rounded-[32px] border border-white/12 bg-white/10 px-4 py-4 backdrop-blur-xl xl:px-5 xl:py-5">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 xl:mx-auto xl:gap-x-5">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={withLang(item.href, locale)}
                      className="px-2 py-2 text-center text-sm font-semibold text-white/92 hover:text-[#f5d899]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="ml-auto flex flex-wrap items-center justify-center gap-2 xl:justify-end">
                  {actionItems.map((item) => (
                    <Link
                      key={item.label}
                      href={withLang(item.href, locale)}
                      title={item.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-base font-semibold text-white"
                    >
                      <HeaderIcon kind={item.kind} />
                    </Link>
                  ))}

                  <LanguageSwitcher locale={locale} />
                </div>
              </div>
            </header>
          </div>

          <div className="grid gap-8 py-2 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#f5d899]">
                {locale === "sq" ? "Mirse vini ne AL Food Book" : "Welcome to AL Food Book"}
              </p>
              <h1 className="display-font mt-4 text-5xl font-bold leading-[0.95] md:text-6xl">
                Restaurant booking in Albania
              </h1>
              <p className="mt-0 text-lg text-white/78">
                {locale === "sq"
                  ? "Postoni menune nga restorantet tuaja dhe bejani me te lehte konsumatorit gjetjen e restorantit, menus, postimeve te ushqimeve dhe rezervimeve ne nje vend."
                  : "Post the menu from your restaurants and make it easier for consumers to find the restaurant, menu, food posts, and reservations in one place."}
              </p>

              <div className="mt-10 flex flex-wrap gap-7">
                <Link
                  href={withLang("/pricing", locale)}
                  className="rounded-full bg-[#d0a85c] px-6 py-3 font-semibold text-[#231a12]"
                >
                  Add Restaurant
                </Link>
                <Link
                  href={withLang("/consumer", locale)}
                  className="rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold"
                >
                  {locale === "sq" ? "Shiko Menute" : "Explore Menus"}
                </Link>
              </div>
            </div>

            <div className="relative min-h-[430px]">
              <div className="absolute right-0 top-12 h-[270px] w-[78%] rounded-[44px] bg-[#4fa56b]" />

              <div className="absolute left-[16%] top-[10%] h-[230px] w-[230px] overflow-hidden rounded-full border-[10px] border-white/75 shadow-2xl">
                <img
                  src={heroDishImages[0]}
                  alt="Dish one"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute right-[8%] top-0 h-[190px] w-[190px] overflow-hidden rounded-full border-[10px] border-white/75 bg-white/10 shadow-2xl">
                <img
                  src={heroDishImages[1]}
                  alt="Dish two"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute bottom-0 right-[10%] h-[210px] w-[210px] overflow-hidden rounded-full border-[10px] border-white/75 shadow-2xl">
                <img
                  src={heroDishImages[2]}
                  alt="Dish three"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <form className="glass-panel relative z-20 mx-auto mt-6 grid max-w-6xl gap-3 rounded-[30px] bg-white px-5 py-5 text-[var(--ink)] shadow-[0_25px_60px_rgba(0,0,0,0.22)] md:translate-y-[60px] md:grid-cols-[1.1fr_1fr_1fr_1fr_auto]">
            <div>
              <p className="mb-2 text-sm font-semibold text-[var(--muted)]">
                {locale === "sq" ? "Kerko ushqim" : "Search food"}
              </p>
              <input
                name="q"
                defaultValue={search}
                placeholder="Pizza, pasta, seafood..."
                className="w-full rounded-2xl border border-[var(--line)] px-4 py-3 outline-none"
              />
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-[var(--muted)]">
                {locale === "sq" ? "Qyteti" : "Location"}
              </p>
              <input
                name="city"
                defaultValue={city}
                placeholder="Tirane"
                className="w-full rounded-2xl border border-[var(--line)] px-4 py-3 outline-none"
              />
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-[var(--muted)]">
                {locale === "sq" ? "Kategoria" : "Category"}
              </p>
              <select className="w-full rounded-2xl border border-[var(--line)] px-4 py-3 outline-none">
                <option>{locale === "sq" ? "Zgjidh kategorine" : "Choose category"}</option>
                <option>Pizza</option>
                <option>Seafood</option>
                <option>Traditional</option>
              </select>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-[var(--muted)]">
                {locale === "sq" ? "Renditja" : "Sorting"}
              </p>
              <select className="w-full rounded-2xl border border-[var(--line)] px-4 py-3 outline-none">
                <option>{locale === "sq" ? "Me te rejat" : "Newest first"}</option>
                <option>{locale === "sq" ? "Cmimi me i ulet" : "Lowest price"}</option>
              </select>
            </div>

            <input type="hidden" name="lang" value={locale} />
            <button className="rounded-2xl bg-[var(--brand)] px-6 py-3 font-semibold text-white md:self-end">
              {locale === "sq" ? "Kerko Tani" : "Search Now"}
            </button>
          </form>
        </div>
      </section>

      <section className="app-shell pt-28">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--brand)]">
              {locale === "sq" ? "Promovime" : "Promotions"}
            </p>
            <h2 className="display-font mt-2 text-4xl font-bold">
              {locale === "sq" ? "10 postime te promovuara" : "10 promoted food posts"}
            </h2>
          </div>
        </div>

        <div className="ticker rounded-[30px]">
          <div className="ticker-track gap-5">
            {[...promotedPosts, ...promotedPosts].map((post, index) => {
              const restaurant = restaurants.find((entry) => entry.id === post.restaurantId);

              if (!restaurant) {
                return null;
              }

              return (
                <Link
                  key={`${post.id}-${index}`}
                  href={withLang(`/posts/${post.slug}`, locale)}
                  className="group relative min-w-[280px] max-w-[320px] overflow-hidden rounded-[28px] shadow-[0_18px_50px_rgba(0,0,0,0.14)]"
                >
                  <div
                    className="aspect-[2/3] bg-cover bg-center transition-transform duration-300 group-hover:scale-[1.03]"
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.0), rgba(0,0,0,0.72)), url(${post.image})`,
                    }}
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-[#d0a85c] px-3 py-2 text-xs font-semibold text-[#231a12]">
                    {locale === "sq" ? "Promovim" : "Promotion"} *
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/75">
                      {restaurant.name}
                    </p>
                    <h3 className="display-font mt-2 text-2xl font-semibold">
                      {pickText(post.title, locale)}
                    </h3>
                    <div className="mt-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-sm text-white/70">{post.city}</p>
                        <p className="mt-1 text-2xl font-bold">{formatCurrency(post.price)}</p>
                      </div>
                      <span className="rounded-full border border-white/18 bg-white/12 px-4 py-2 text-sm font-semibold backdrop-blur">
                        Add to cart
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="app-shell pt-14">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent)]">
            {locale === "sq" ? "Postime Pinn" : "Pinned posts"}
          </p>
          <h2 className="display-font mt-2 text-4xl font-bold">
            {locale === "sq"
              ? "20 postime pinn ne slideshow"
              : "20 pinned posts in a moving slideshow"}
          </h2>
        </div>

        <div className="ticker rounded-[28px] border border-[var(--line)] bg-[#261e18] px-3 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
          <div className="ticker-track">
            {[...pinnedPosts, ...pinnedPosts].map((post, index) => (
              <Link
                key={`${post.id}-${index}`}
                href={withLang(`/posts/${post.slug}`, locale)}
                className="flex min-w-[260px] items-center gap-3 rounded-[12px] border border-white/8 bg-[#3a2b20] px-3 py-2 text-white"
              >
                <div
                  className="h-12 w-12 shrink-0 rounded-[8px] bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#f4d48c]">
                    {pickText(post.title, locale)}
                  </p>
                  <p className="mt-1 text-xs text-white/70">{post.city}</p>
                </div>
                <span className="text-lg font-bold text-[#f4d48c]">
                  {formatCurrency(post.price)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="latest-posts" className="app-shell pt-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--brand)]">
              {locale === "sq" ? "Postimet" : "Posts"}
            </p>
            <h2 className="display-font mt-2 text-4xl font-bold">
              {locale === "sq" ? "Postimet me te fundit" : "Latest restaurant posts"}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Tirane", "Durres", "Vlore", "Shkoder", "Sarande"].map((item) => (
              <Link
                key={item}
                href={withLang(`/?city=${item}`, locale)}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--muted)] shadow-sm"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {latestPosts.map((post, index) => {
            const restaurant = restaurants.find((entry) => entry.id === post.restaurantId);

            if (!restaurant) {
              return null;
            }

            return (
              <article
                key={post.id}
                className="relative overflow-hidden rounded-[28px] border border-[#e6ddd2] bg-white p-3 shadow-[0_18px_48px_rgba(0,0,0,0.08)]"
              >
                <Link
                  href={withLang(`/posts/${post.slug}`, locale)}
                  className="absolute inset-0 z-0"
                  aria-label={pickText(post.title, locale)}
                />

                {index === 0 ? (
                  <div className="absolute left-4 top-2 z-10 text-7xl font-black text-[#141414]">
                    1
                  </div>
                ) : null}

                <div
                  className="relative z-10 h-64 overflow-hidden rounded-[22px] bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.image})` }}
                >
                  <div className="absolute right-3 top-3 rounded-full bg-white/88 px-3 py-1 text-sm font-bold text-[#0d7f32]">
                    {formatCurrency(post.price)}
                  </div>

                  <Link
                    href={withLang(`/restaurants/${restaurant.slug}`, locale)}
                    className="absolute bottom-3 right-3 block h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-white shadow-md"
                  >
                    <div
                      className="h-full w-full bg-cover bg-center"
                      style={{
                        backgroundImage: `url(${restaurant.gallery[0] ?? restaurant.banner})`,
                      }}
                    />
                  </Link>
                </div>

                <div className="relative z-10 px-2 pb-2 pt-4">
                  <p className="display-font text-3xl font-semibold">{restaurant.name}</p>
                  <p className="mt-2 text-lg text-[var(--muted)]">
                    {pickText(post.title, locale)}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <p className="text-xl font-semibold">Location: {post.city}</p>
                    <span className="rounded-[8px] bg-[#5f5a56] px-3 py-2 text-sm font-semibold text-white">
                      CARD
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div id="footer">
        <SiteFooter locale={locale} />
      </div>
    </main>
  );
}
