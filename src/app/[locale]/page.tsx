import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/ui/Header";
import { Collections } from "@/components/store/Collections";
import { Hero } from "@/components/hero/Hero";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <Header />
      <Hero />
      <Collections />
    </div>
  );
}
