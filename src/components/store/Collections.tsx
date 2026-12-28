import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { collections } from "@/lib/collections";

export function Collections() {
  const t = useTranslations("collections");
  return (
    <section className="px-6 py-20 md:px-16">
      <h2 className="font-display text-4xl">{t("title")}</h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {collections.map((slug) => (
          <li key={slug}>
            {/* Arched top, like a boutique niche */}
            <Link href={`/collections/${slug}`} className="flex h-full min-h-80 flex-col justify-end rounded-t-full border border-olive/50 px-6 pb-8 pt-32 text-center transition-colors hover:bg-forest hover:text-ivory">
              <h3 className="font-display text-3xl">{t(`${slug}.name`)}</h3>
              <p className="mt-3 text-sm leading-loose">{t(`${slug}.text`)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
