import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  FileText,
  Target,
  Phone,
  Scale,
} from "lucide-react";


export const flow = [
  "Search",
  "Website",
  "Engagement",
  "Inquiry",
  "Customer",
];


export const Items = [
  {
    icon: Target,
    title: "Target the Right Search Intent",
    desc: [
      "We target the keywords that customers use, with more emphasis on commercial and service-related keywords."
    ]
  },
  {
    icon: FileText,
    title: "Create Better Landing Pages",
    desc: [
      "Describe what you do, who you do it for, and why your visitors should contact you on all your service pages."
    ]
  },
  {
    icon: Phone,
    title: "Turn Traffic Into Inquiries",
    desc: [
      "SEO and Conversion are designed to work in harmony to make it as easy as possible for your visitors to call, fill in a form, get a quote or contact you."
    ]
  },
  {
    icon: Scale,
    title: "Measure What Matters",
    desc: [
      "Details of each contributing to search engine optimization can be monitored that include organic traffic, keywords of visibility, interaction, conversions and many other factors."
    ]
  },
];

export const growthContent = {
  label: "Business Growth",
  heading: "More Than Rankings: SEO Focused on Business Growth",
  intro: [
    "Achieving better search visibility is beneficial only if it delivers the right visitors to your site. Geekonomy thrives on linking SEO efforts to business-appropriate activities, including relevant searches, website visits, as well as calls, form fills and customer inquiries."
  ],
  flowLabel: "Our approach follows a simple path:",
  bottom: [
    "As an **SEO Company Andover**, Geekonomy concentrates on constructing search prominence that leads to a quantifiable customer journey, not just ranks of more keywords in search listings."
  ],
  card: Items,
  flow: flow
} satisfies IconCardLayout;
