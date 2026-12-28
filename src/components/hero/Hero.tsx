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
      <section
        dir="ltr"
        className="relative flex flex-col md:flex-row min-h-[80dvh] items-center gap-4 md:gap-6 px-4 md:px-6 pb-16"
      >
        <p
          aria-label="1970"
          className="shrink-0 flex flex-row md:flex-col self-center font-display text-2xl md:text-3xl leading-none"
        >
          {[..."1970"].map((d, i) => (
            <span aria-hidden="true" key={i}>
              {d}
            </span>
          ))}
        </p>

        <div className="min-w-0 flex-1 max-w-xl">
          <h1>
            <Image
              src="/brand/logo.png"
              alt="غُصن GHOSN"
              width={972}
              height={504}
              className="h-auto w-full max-w-[340px] md:max-w-none"
            />
          </h1>
          <div dir="auto" className="mt-8">
            <p className="font-arabic text-3xl leading-[1.9] md:text-4xl">
              {t("tagline")}
            </p>
            <p className="mt-2 text-base leading-loose">{t("sub")}</p>
            <Link
              href="/collections"
              className="mt-8 inline-block border border-olive/60 px-6 py-2.5"
            >
              {t("cta")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
