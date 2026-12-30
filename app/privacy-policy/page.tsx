import type { Metadata } from "next";
import { createPageMetadata, getDynamicSEODataFromHeaders } from "@/seoData";
import PrivacyPolicyPage from "@/components/privacypolicy/Herosection";

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata(await getDynamicSEODataFromHeaders("privacy-policy"));
}

export default function PrivacyPolicy() {
  return (
    <main className="bg-black">

    {/* <Hero /> */}
    <PrivacyPolicyPage/>
  

      </main>
  );
}

