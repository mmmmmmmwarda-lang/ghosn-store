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
        className="relative flex min-h-[80dvh] items-center gap-4 sm:gap-6 px-4 sm:px-6 pb-16"
      >
        <p
          aria-label="1970"
          className="shrink-0 flex flex-col self-center font-display text-2xl sm:text-3xl leading-[1.35] text-olive/80"
        >
          {[..."1970"].map((d, i) => (
            <span aria-hidden="true" key={i}>
              {d}
            </span>
          ))}
        </p>

        <div className="min-w-0 flex-1 max-w-xl mx-auto text-center">
          <h1 className="flex justify-center">
            <Image
              src="/brand/logo.png"
              alt="غُصن GHOSN"
              width={972}
              height={504}
              className="h-auto w-full max-w-[300px] sm:max-w-[420px]"
            />
          </h1>
          <div dir="auto" className="mt-6 sm:mt-8">
            <p className="font-arabic text-3xl sm:text-4xl leading-[1.9]">
              {t("tagline")}
            </p>
            <p className="mt-2 text-sm sm:text-base leading-loose">
              {t("sub")}
            </p>
            <Link
              href="/collections"
              className="mt-7 sm:mt-8 inline-block border border-olive/60 px-7 py-3 text-sm sm:text-base"
            >
              {t("cta")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
