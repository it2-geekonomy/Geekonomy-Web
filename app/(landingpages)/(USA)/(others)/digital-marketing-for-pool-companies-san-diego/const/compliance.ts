import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import { MapPin, Mail, FileText, Globe } from "lucide-react";

export const cards = [
  {
    icon: MapPin,
    title: "United States — CCPA, FTC & California Advertising Standards",
    desc:
      "With respect to data collection and sharing, in California, the CCPA imposes some of the most aggressive regulations for data collection and handling in the United States. All landing pages and lead capture forms we build for you contain easy-to-read privacy and cookie disclosures and data handling disclosures that comply with the CCPA. All advertising copy is compliant with the FTC’s guidelines for advertising. Prospect data captured through your campaigns is used solely for stated purposes, and is not supplied to third parties other than the technological platforms necessary to run the ads."
  },
  {
    icon: Mail,
    title: "Canada — CASL, PIPEDA & Email Consent Requirements",
    desc:
      "We follow the rules of Canada‘s Anti-Spam Legislation (CASL) for all email marketing and PIPEDA principles for data management for campaigns and communication with a Canadian element. We always obtain consent prior to the start of email sequences; unsubscribe processes are clear and functioning in all emails; data is kept no longer than needed-minimization of data is always a priority; privacy policy disclosures are in easily understandable language – not formulating complex sentences with the aim to philosophize with the obvious.",
  },
  {
    icon: FileText,
    title: "United Kingdom — UK GDPR & ICO Compliance",
    desc:
      "In the context of anything related to a campaign involving UK markets, we have a notice that falls under the UK GDPR regime administered by the ICO. We have a lawful processing basis for the collection of any personal data for paid campaigns. Our cookie consent notices meet ICO requirements. Paid email marketing campaigns to UK contacts had prior consent confirmed, and we have data processing agreements in place with all campaign distribution platforms. Our compliance records are available for review if required."
  },
  {
    icon: Globe,
    title: "Europe — EU GDPR & ePrivacy Directive",
    desc:
      "For campaigns targeting the EU, we use the General Data Protection Regulation and the ePrivacy Directive for electronic communications and cookie permissions. We ensure consent management is activated, platform data agreements are in place, and all personal data usage practices include purpose limitation and data minimisation before any EU campaign goes live. Privacy is an operational norm, not a voluntary compliance check completed and forgotten."
  },
];

export const complianceContent = {
  label: "PRIVACY & DATA COMPLIANCE",
  heading: "Protecting Your Client’s Data at Every Stage of Your Campaigns",
  intro: [
    "All the campaigns we run for San Diego pool businesses (and truly all the markets we target) are designed from the very beginning with data privacy in mind. Here’s a look at how that plays out in the markets we cover."
  ],
  card: cards
} satisfies IconCardLayout;
