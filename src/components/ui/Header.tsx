import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Header() {
  const t = useTranslations();
  const other = useLocale() === "ar" ? "en" : "ar";
  return (
    <header className="relative z-20">
      <div className="flex h-[31px] items-center justify-center gap-4 whitespace-nowrap bg-forest text-[13px] text-[#cbb78c]">
        <span aria-hidden>•</span><span>{t("hero.announce")}</span>
        <span aria-hidden>•</span><span className="tracking-[0.15em]">1970</span>
        <span aria-hidden>•</span>
      </div>
      <div dir="ltr" className="relative flex h-12 items-center justify-between border-b border-gold/30 px-5">
        <details>
          <summary aria-label={t("tabs.menu")} className="flex size-5 cursor-pointer list-none flex-col justify-center gap-[6px] [&::-webkit-details-marker]:hidden">
            <span className="h-[1.5px] w-[18px] bg-forest" /><span className="h-[1.5px] w-[18px] bg-forest" />
          </summary>
          <div className="absolute inset-x-0 top-12 flex flex-col items-center gap-4 border-b border-gold/30 bg-ivory py-5 text-sm">
            <Link href="/collections">{t("nav.collections")}</Link>
            <Link href="/" locale={other} lang={other}>{t("nav.switch")}</Link>
          </div>
        </details>
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 font-display text-[25px] tracking-[0.3em] [text-indent:0.3em]">GHOSN</Link>
        <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="1.5" aria-label={t("tabs.bag")}>
          <path d="M5 8h14v13H5V8Zm4 0V6a3 3 0 0 1 6 0v2" />
          <circle cx="20" cy="6" r="4" className="fill-gold" stroke="none" />
        </svg>
      </div>
    </header>
  );
}