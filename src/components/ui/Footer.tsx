import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { collections } from "@/lib/collections";

export function Footer() {
  const t = useTranslations();
  return (
    <footer className="bg-forest px-6 py-14 text-ivory md:px-16">
      <div className="flex flex-wrap justify-between gap-10">
        <div>
          <p className="font-display text-3xl">{t("meta.title")}</p>
          <p className="mt-3 text-sm leading-loose">{t("hero.sub")}</p>
        </div>
        <ul className="space-y-3 text-sm">
          {collections.map((slug) => (
            <li key={slug}><Link href={`/collections/${slug}`} className="hover:underline">{t(`collections.${slug}.name`)}</Link></li>
          ))}
        </ul>
      </div>
      <p className="mt-10 border-t border-ivory/20 pt-6 text-xs">© {new Date().getFullYear()} GHOSN</p>
    </footer>
  );
}
