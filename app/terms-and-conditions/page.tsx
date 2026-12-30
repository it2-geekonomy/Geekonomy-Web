import TermsAndConditions from "@/components/termsandconditions/Herosection";
import type { Metadata } from "next";
import { createPageMetadata, getDynamicSEODataFromHeaders } from "@/seoData";

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata(await getDynamicSEODataFromHeaders("terms-and-conditions"));
}

export default function PrivacyPolicy() {
  return (
    <main className="bg-black">
      
  <TermsAndConditions/>

      </main>
  );
}

