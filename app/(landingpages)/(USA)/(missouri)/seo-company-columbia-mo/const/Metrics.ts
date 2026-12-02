import {
  Target,
  Phone,
  Map,
  ALargeSmall,
  Rocket,
  DollarSign,
  Funnel,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Rocket,
    title: "Organic traffic",
    desc: [
      "The volume of targeted visitors to your website from search."
    ]
  },
  {
    icon: ALargeSmall,
    title: "Keyword visibility",
    desc: [
      "How you rank in search results for the most valuable service and location keywords."
    ]
  },
  {
    icon: Map,
    title: "Google Maps visibility",
    desc: [
      "How frequently your company is shown for based local searches."
    ]
  },
  {
    icon: Target,
    title: "Local rankings",
    desc: [
      "How your most important pages rank for relevant Columbia, MO searches."
    ]
  },
  {
    icon: Phone,
    title: "Number of phone calls and enquiries",
    desc: [
      "The amount of prospective customers taking immediate activity."
    ]
  },
  {
    icon: Target,
    title: "Qualified leads",
    desc: [
      "Is your organic search directing visitors who represent your target demographic."
    ]
  },
  {
    icon: Funnel,
    title: "Conversion rate",
    desc: [
      "The efficiency with which your site converts organic visitors into leads or customers."
    ]
  },
  {
    icon: DollarSign,
    title: "Organic revenue",
    desc: [
      "The business value attributed to your SEO efforts."
    ]
  },
];

export const metricsContent = {
  label: "Metrics",
  heading: "Track the SEO Metrics That Matter",
  intro: [
    "Measuring SEO success should be based on the results that are relevant to your business, not rankings. Geekonomy measures the key metrics that will allow you to understand how your website is performing for Columbia, MO and identify areas for improvement.",
  ],
  card: Items,
  bottom: [
    "From here we can keep track of how the metrics relate back to your targets and continually improve your SEO by directing resources to the areas of most opportunity.",
  ],
} satisfies IconCardLayout;