import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/ui/Header";
import { Collections } from "@/components/store/Collections";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  return (<><Header /><main><Collections /></main></>);
}
