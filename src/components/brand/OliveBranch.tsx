import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { OliveBranch } from "@/components/brand/OliveBranch";

const POEM_LINES = [
  "من غصنٍ يفيض شذا الأريج",
  "يحكي حكايا التراث العريق",
  "عبيرٌ يلامس سحر النفوس",
  "يرسم للطيب أبهى طريق",
];

export function Hero() {
  const t = useTranslations("hero");

  return (
    <main className="relative overflow-x-hidden bg-[#f5f0e6]">
      {/* شريط 1970 المتحرك */}
      <div className="overflow-hidden bg-[#3a4738] py-2 text-[#f5f0e6]">
        <div className="ghosn-marquee gap-6 whitespace-nowrap text-xs tracking-[0.25em] sm:text-sm">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i}>• 1970</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto flex min-h-[80dvh] max-w-4xl flex-col justify-center px-4 py-10 sm:px-6">
        {/* الغصن + 4 سطور جنبه */}
        <div className="grid grid-cols-[1.15fr_1fr] items-center gap-3 sm:gap-8">
          <div className="flex justify-end">
            <OliveBranch className="w-40 sm:w-64 md:w-72" />
          </div>
          <div
            dir="rtl"
            className="font-arabic text-sm leading-[1.9] text-[#2f3a2e] sm:text-lg"
          >
            {POEM_LINES.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>

        {/* اللوجو في النص + الكلام + الزر الأخضر الكريمي */}
        <div className="mx-auto mt-8 flex w-full max-w-md flex-col items-center text-center">
          <h1>
            <Image
              src="/brand/logo.png"
              alt="غُصن GHOSN"
              width={972}
              height={504}
              className="h-auto w-56 sm:w-72"
            />
          </h1>

          <div dir="auto" className="mt-8">
            <p className="font-arabic text-3xl leading-[1.7] text-[#2f3a2e] sm:text-4xl">
              {t("tagline")}
            </p>
            <p className="mt-2 text-sm leading-loose text-[#4a5248] sm:text-base">
              {t("sub")}
            </p>
            <Link
              href="/collections"
              className="mt-8 inline-block rounded-sm bg-[#3a4738] px-8 py-3 font-arabic text-base text-[#f5f0e6] transition hover:opacity-90"
            >
              اكتشف مجمعاتك
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
