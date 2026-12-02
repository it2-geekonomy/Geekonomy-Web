import {
  Users,
  TrendingUp,
  Target,
  Search,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Search,
    title: "Increase Local Search Visibility",
    desc: [
      "By optimizing your website and local presence you make your business more relevant for searches associated with your services and location."
    ]
  },
  {
    icon: Users,
    title: "Generate Qualified Organic Traffic",
    desc: [
      "SEO focuses on attracting the right kind of visitors who are actually looking for the solutions you offer."
    ]
  },
  {
    icon: TrendingUp,
    title: "Build Long-Term Online Visibility",
    desc: [
      "Continual optimization, quality content, technical improvements, and local SEO strategies can provide a solid foundation for achieving sustainable organic visibility."
    ]
  },
  {
    icon: Target,
    title: "Turn Search Traffic Into Leads",
    desc: [
      "We connect visibility with conversions by making your service pages straightforward, concise, and engaging. Visually attractive calls to action, easy-to-spot contact options, simple navigation, and relevant content help encourage potential customers to get in touch."
    ]
  },
];

export const whySeoMatterContent = {
  label: "Why SEO Matters",
  heading: "Why SEO Matters for Businesses in Miramar",
  intro: [
    "Having a solid organic search presence allows a company to become more visible to consumers when they search for their product or service. SEO provides the basis for attracting visitors through non-paid search traffic gradually in a second step, rather than relying solely on paid advertising on the first step.",
    "When it comes to seo services in miramar fl, the approach can be customized based on the specific searches performed by local customers, the purpose they are seeking, and the offerings that are valued by the business.",
  ],
  card: Items,
} satisfies IconCardLayout;