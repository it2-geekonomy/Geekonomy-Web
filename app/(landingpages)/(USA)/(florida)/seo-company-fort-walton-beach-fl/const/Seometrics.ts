
import {
  Target,
  Map,
  Users,
  Phone,
  FileText,
  Percent,
  Layout,
  DollarSign,
  MapPin,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const MetricsItems = [
  {
    icon: Target,
    title: "Organic traffic",
    desc: [
      "Monitor how many relevant visitors reach your website through search.",
    ],
  },
  {
    icon: MapPin,
    title: "Keyword visibility",
    desc: [
      "Track important commercial and local search terms and how your visibility changes over time.",
    ],
  },
  {
    icon: Map,
    title: "Google Maps visibility",
    desc: [
      "Evaluate how your business performs for relevant local searches.",
    ],
  },
  {
    icon: Users,
    title: "Qualified leads",
    desc: [
      "Measure enquiries generated through organic search.",
    ],
  },
  {
    icon: Phone,
    title: "Phone calls",
    desc: [
      "Identify valuable calls that originate from your search presence.",
    ],
  },
  {
    icon: FileText,
    title: "Form submissions",
    desc: [
      "Track quote requests, contact forms, appointment requests, and other conversions.",
    ],
  },
  {
    icon: Percent,
    title: "Conversion rate",
    desc: [
      "Understand how effectively organic visitors become potential customers.",
    ],
  },
  {
    icon: Layout,
    title: "Landing-page performance",
    desc: [
      "Identify pages attracting valuable traffic and opportunities for improvement.",
    ],
  },
  {
    icon: DollarSign,
    title: "SEO ROI",
    desc: [
      "Where reliable conversion and revenue tracking is available, connect organic performance with business outcomes.",
    ],
  },
];

export const seoMetricsContent = {
  label: "Seo Metrics",
  heading: "Track the SEO Metrics That Matter to Your Business",
  intro: [
    "SEO performance should be measured by more than where a few keywords appear in Google. The most useful metrics show whether your increased visibility is bringing the right audience to your website and creating meaningful business opportunities.",
    "As a Fort Walton Beach SEO company, Geekonomy tracks performance across the areas that matter most to your campaign, including:",
  ],
  card: MetricsItems,
  bottom: [
    "Regular measurement also helps us identify what deserves more attention. If a page is receiving impressions but few clicks, we can improve its search presentation. If it attracts traffic but generates few enquiries, we can examine its content and conversion experience.",
    "The goal is to turn SEO data into actionable decisions so your campaign becomes more effective as it grows.",
  ],
} satisfies IconCardLayout;