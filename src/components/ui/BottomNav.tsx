import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const bag = "M5 8h14l-1 13H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2";
const tabs = [
  { key: "home", href: "/", d: "M20 4C9 4 4 10 6 18c9 1 15-4 14-14ZM4 21 14 10" },
  { key: "shop", href: "/collections", d: bag },
  { key: "wishlist", href: null, d: "M12 20S3 15 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.500C21 15 12 20 12 20Z" },
  { key: "bag", href: null, d: bag },
] as const;

export function BottomNav() {
  const t = useTranslations("tabs");
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid h-[57px] grid-cols-4 border-t border-gold/30 bg-ivory md:hidden">
      {tabs.map(({ key, href, d }) => {
        const body = (
          <>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d={d} /></svg>
            <span className="text-[10px]">{t(key)}</span>
          </>
        );
        const cls = "flex flex-col items-center justify-center gap-0.5 " + (key === "home" ? "text-forest" : "text-olive");
        return href ? <Link key={key} href={href} className={cls}>{body}</Link> : <span key={key} className={cls}>{body}</span>;
      })}
    </nav>
  );
}