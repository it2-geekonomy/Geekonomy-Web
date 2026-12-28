import LastSection from "@/components/case-studies/LastSection";
import { getDynamicSEODataFromHeaders, createPageMetadata } from "@/seoData";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata(await getDynamicSEODataFromHeaders("case-studies"));
}

export default function CaseStudiesPage() {
  return (
    <div>
      <LastSection />
    </div>
  );
}
