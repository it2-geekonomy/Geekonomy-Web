import { Phone, TrendingUp, MapPin, LayoutGrid, LayoutTemplate, Clock, BriefcaseBusiness } from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const metrics = [
  {
    icon: Phone,
    title: "Track Qualified Pool Leads",
    desc: "We target high-value conversions including quote requests, consultation requests, contact form submissions, and phone calls from potential clients interested in your services.",
  },
  {
    icon: TrendingUp,
    title: "Measure Organic Search Growth",
    desc: "Indicators of SEO success will include increases in organic visibility, keyword rankings, relevant search traffic, local search visibility, and interaction with critical service pages.",
  },
  {
    icon: MapPin,
    title: "Monitor Google Maps Performance",
    desc: "Be search-friendly for a local pool business. For a local pool business, Google Maps visibility can be significant for customer engagement. We look after appropriate local search performance and engagements, such as website visits, phone calls, and direction requests for tracked keywords.",
  },
  {
    icon: LayoutGrid,
    title: "Analyze Paid Advertising Performance",
    desc: "With regard to Google Ads and other paid campaigns, campaign-level metrics are tracked, such as impressions, clicks, conversion rate, and cost per lead, so we can look out for areas of improvement.",
  },
  {
    icon: LayoutTemplate,
    title: "Improve Website Conversion Rates",
    desc: "More traffic doesn’t mean more customers. We analyze how visitors are converting on your landing pages and identify ways to improve your calls to action, forms, messaging, trust signals, and other conversion elements.",
  },
  {
    icon: Clock,
    title: "Understand Your Cost Per Lead",
    desc: "Having visibility into the costs involved in producing a lead enables you to make smarter marketing choices. We watch your cost per lead and compare performance between campaigns, services, and acquisition channels.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Connect Marketing to Business Growth",
    desc: "The goal is to get beneath the surface numbers and learn how marketing helps your pipeline.By measuring each stage, we will show you where your marketing is working and where adjustments will have a big impact on your business.",
  },
];

export const tags = [
  "Qualified leads",
  "Phone calls",
  "Quote requests",
  "Consultation requests",
  "Organic traffic",
  "Local search visibility",
  "Google Maps actions",
  "Keyword rankings",
  "Conversion rate",
  "Cost per lead",
  "Paid advertising performance",
  "Landing-page performance",
  "Customer acquisition trends",
];

export const metricsContent = {
  label: "MEASURABLE GROWTH",
  heading: "Pool Marketing Results That Matter",
  intro: [
    "The goal of a good pool marketing campaign is not to bring in visitors to your website. However, to develop new business, it should enable your company to receive qualified leads, minimize your marketing investment, and establish a direct relationship from your web presence to your bottom line.",
    "Quantifies how well you are progressing through the entire marketing funnel. So you understand how your campaign is contributing to business."
  ],
  bottom: [
    "Improved measurement means better decisions, and better decisions mean a more efficient pool marketing plan."
  ],
  card: metrics,
  tagPanel: { heading: "Marketing Metrics We Can Track", tags }
} satisfies IconCardLayout;
