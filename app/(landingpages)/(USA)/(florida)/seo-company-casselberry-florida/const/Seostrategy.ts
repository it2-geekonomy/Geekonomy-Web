import {
  Target,
  Phone,
  CalendarCheck2,
  MapPinned,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Target,
    title: "Generate More Qualified Leads",
    desc: [
      "Target relevant searches from people who are actively looking for the products or services you provide."
    ]
  },
  {
    icon: Phone,
    title: "Increase Phone Calls",
    desc: [
      "Optimize local visibility and landing pages to make it easier for potential customers to contact your business directly."
    ]
  },
  {
    icon: CalendarCheck2,
    title: "Drive Appointment Requests",
    desc: [
      "Build service-focused pages that clearly communicate your offerings and encourage visitors to take the next step."
    ]
  },
  {
    icon: MapPinned,
    title: "Increase Store Visits",
    desc: [
      "For businesses serving customers at a physical location, local SEO can help improve visibility for relevant location-based searches."
    ]
  },
  {
    icon: ShoppingCart,
    title: "Support E-commerce Sales",
    desc: [
      "Optimize product and category pages to help shoppers discover your products through relevant organic searches."
    ]
  },
  {
    icon: TrendingUp,
    title: "Improve Conversion Opportunities",
    desc: [
      "SEO traffic becomes more valuable when visitors can quickly understand your services, find important information, and take action."
    ]
  },
];

export const seoStrategyContent = {
  label: "SEO Strategy",
  heading: "SEO Strategies Built Around Your Business Goals",
  intro: [
    "SEO should support measurable business objectives rather than simply generating website visits. Geekonomy develops strategies around what you want your website to accomplish, whether that means increasing qualified inquiries, generating more phone calls, attracting appointment requests, or bringing more customers to your business.",
    "A customized strategy from an experienced seo company casselberry can connect search visibility with the actions that matter to your business. We identify valuable search opportunities, optimize the pages that support those opportunities, and improve the journey from search result to conversion.",
  ],
  card: Items,
  bottom: [
    "Geekonomy combines search optimization with conversion-focused page improvements to create a stronger path from visibility to business results.",
  ],
} satisfies IconCardLayout;