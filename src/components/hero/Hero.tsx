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
        className="relative flex min-h-[80dvh] items-center gap-4 px-4 pb-16 sm:gap-6 sm:px-6"
      >
        <p
          aria-label="1970"
          className="flex w-6 shrink-0 flex-col items-center self-center font-display text-2xl leading-[1.45] sm:w-auto sm:text-3xl"
        >
          {[..."1970"].map((d, i) => (
            <span aria-hidden="true" key={i}>
              {d}
            </span>
          ))}
        </p>

        <div className="min-w-0 flex-1 max-w-[220px] sm:max-w-md">
          <h1>
            <Image
              src="/brand/logo.png"
              alt="غُصن GHOSN"
              width={972}
              height={504}
              className="h-auto w-full"
            />
          </h1>
          <div dir="auto" className="mt-8">
            <p className="font-arabic text-2xl leading-[1.9] sm:text-4xl">
              {t("tagline")}
            </p>
            <p className="mt-2 text-sm leading-loose sm:text-base">{t("sub")}</p>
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
