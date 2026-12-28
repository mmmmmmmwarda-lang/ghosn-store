import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Header } from "@/components/ui/Header";
import { Link } from "@/i18n/navigation";
import { collections } from "@/lib/collections";

export const dynamicParams = false;
export const generateStaticParams = () => collections.map((slug) => ({ slug }));

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const key = collections.find((c) => c === slug);
  if (!key) notFound();
  const t = await getTranslations("collections");
  return (
    <>
      <Header />
      <main className="min-h-[60dvh] px-6 py-20 md:px-16">
        <h1 className="font-display text-5xl">{t(`${key}.name`)}</h1>
        <p className="mt-4 leading-loose">{t(`${key}.text`)}</p>
        <p className="mt-12">{t("empty")}</p>
        <Link href="/collections" className="mt-4 inline-block underline underline-offset-4">{t("all")}</Link>
      </main>
    </>
  );
}
