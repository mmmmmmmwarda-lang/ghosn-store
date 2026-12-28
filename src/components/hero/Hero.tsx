import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { OliveBranch } from "@/components/brand/OliveBranch";

export function Hero() {
  const t = useTranslations("hero");
  return (
            <main className="relative overflow-x-hidden">
      <OliveBranch />
      {/* Physical layout stays left-anchored in both languages so the branch never covers text */}
                  <section dir="ltr" className="relative flex flex-col md:flex-row min-h-[80dvh] items-center gap-6 px-6 pb-16">
        <p aria-label="1970" className="flex flex-col self-center font-display text-3xl leading-[1.5] text-olive">
          {[..."1970"].map((d, i) => <span aria-hidden key={i}>{d}</span>)}
        </p>
        <div className="max-w-xl">
          <h1>
            <Image src="/brand/logo.png" alt="غُصن GHOSN" width={972} height={504} preload className="h-auto w-64 md:w-[26rem]" />
          </h1>
          <div dir="auto" className="mt-8">
            <p className="font-arabic text-3xl leading-[1.9] md:text-4xl">{t("tagline")}</p>
            <p className="mt-2 text-base leading-loose">{t("sub")}</p>
            <Link href="/collections" className="mt-8 inline-block border border-olive/60 px-8 py-3 text-sm hover:bg-forest hover:text-ivory">{t("cta")}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
