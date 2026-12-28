import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const items = ["collections", "heritage", "boutique", "craft"] as const;

export function Header() {
  const t = useTranslations("nav");
  const other = useLocale() === "ar" ? "en" : "ar";
  return (
    <header className="relative z-20 flex flex-wrap items-center gap-x-10 gap-y-3 border-b border-olive/30 px-6 py-5 md:px-16">
      <Link href="/" className="font-display text-2xl" dir="ltr">
        GHOSN <span className="text-olive">|</span> <span className="font-arabic" lang="ar">غُصن</span>
      </Link>
      {/* Links are enabled as each page is built */}
      <ul className="hidden gap-8 text-sm md:flex">
        {items.map((key) => <li key={key}>{key === "collections" ? <Link href="/collections" className="underline-offset-4 hover:underline">{t(key)}</Link> : t(key)}</li>)}
      </ul>
      <Link href="/" locale={other} lang={other} className="ms-auto text-sm underline-offset-4 hover:underline">
        {t("switch")}
      </Link>
    </header>
  );
}
