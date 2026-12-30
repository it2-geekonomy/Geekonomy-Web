import HomeClient from "./HomeClient";
import type { Metadata } from "next";
import { getDynamicSEODataFromHeaders, createPageMetadata } from "@/seoData";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildHomePageJsonLd } from "@/lib/schema/home";

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata(await getDynamicSEODataFromHeaders("home"));
}

export default function Home() {
  return (
    <>
      <JsonLd data={buildHomePageJsonLd()} />
      <HomeClient />
    </>
  );
}
