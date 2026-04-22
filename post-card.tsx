import Link from "next/link";
import { FoodPost, Locale, Restaurant } from "@/lib/types";
import { formatCurrency, pickText, withLang } from "@/lib/platform";

export function PostCard({
  post,
  restaurant,
  locale,
}: {
  post: FoodPost;
  restaurant: Restaurant;
  locale: Locale;
}) {
  return (
    <Link
      href={withLang(`/posts/${post.slug}`, locale)}
      className="glass-panel group overflow-hidden rounded-[28px]"
    >
      <div
        className="aspect-[2/3] bg-cover bg-center transition-transform duration-300 group-hover:scale-[1.02]"
        style={{ backgroundImage: `url(${post.image})` }}
      />
      <div className="p-5">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
          {restaurant.name} | {post.city}
        </p>
        <h3 className="display-font mt-2 text-2xl font-semibold">
          {pickText(post.title, locale)}
        </h3>
        <div className="mt-3 flex items-center justify-between">
          <span className="rounded-full bg-[#fff7ef] px-3 py-2 text-sm font-semibold text-[var(--brand)]">
            {formatCurrency(post.price)}
          </span>
          <span className="text-sm text-[var(--muted)]">
            {new Date(post.createdAt).toLocaleDateString("en-GB")}
          </span>
        </div>
      </div>
    </Link>
  );
}
