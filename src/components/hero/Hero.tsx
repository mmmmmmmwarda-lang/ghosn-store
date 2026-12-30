import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { OliveBranch } from "@/components/brand/OliveBranch";

export function Hero() {
  const t = useTranslations("hero");
  return (
    <main className="relative mx-auto max-w-[430px] text-center">
      <OliveBranch />

      <section className="relative z-20 flex flex-col items-center pt-[62px]">
        <h1>
          <Image src="/brand/logo.png" alt="غُصن GHOSN" width={972} height={504} preload className="h-auto w-[173px]" />
        </h1>
        <p className="mt-3 font-arabic text-[27px] leading-[36px]">{t("tagline")}</p>
        <p className="mt-1 text-[12px] leading-[18px]">{t("sub")}</p>

        {/* القوس */}
        <div className="relative mt-5 h-[310px] w-[230px]">
          <div className="absolute inset-x-0 top-0 h-[296px] rounded-t-full border border-gold/70" />
          <div className="absolute left-[7px] top-[7px] flex h-[303px] w-[216px] flex-col justify-end rounded-t-full bg-[#ebe6da] pb-4">
            <p className="text-[17px] font-bold">{t("product")}</p>
            <p className="mt-1 whitespace-nowrap text-[9px]">{t("notes")}</p>
          </div>
        </div>

        <p className="mt-2 h-[24px] text-[16px] font-bold">{t("price")}</p>

        <Link href="/collections" className="mt-2 flex h-9 w-[224px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest text-ivory">
          <span className="text-[14px] font-bold">{t("order")}</span>
          <span className="h-3 w-px bg-gold" />
          <span className="text-[11px]">{t("cod")}</span>
          <span aria-hidden className="text-gold">↗️</span>
        </Link>

        <ul className="mt-6 flex h-[30px] w-full items-center justify-center gap-3 whitespace-nowrap bg-[#ebe6da] text-[12px]">
          <li>{t("f1")}</li><li aria-hidden className="text-gold">•</li>
          <li>{t("f2")}</li><li aria-hidden className="text-gold">•</li>
          <li>{t("f3")}</li>
        </ul>
      </section>
    </main>
  );
}