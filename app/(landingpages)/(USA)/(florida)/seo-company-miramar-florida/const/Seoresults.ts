import {
  Search,
  TrendingUp,
  Users,
  Target,
  BarChart3,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Search,
    title: "Improve Search Visibility",
    desc: [
      "We optimize your website and content to make them more relevant to targeted keywords and search queries, helping grow your business's presence in organic search results."
    ]
  },
  {
    icon: TrendingUp,
    title: "Increase Organic Traffic",
    desc: [
      "We help attract qualified visitors to your website through search engines without requiring you to pay for every click. Our strategy focuses on traffic relevant to your products, services, and potential customers."
    ]
  },
  {
    icon: Users,
    title: "Generate More Leads",
    desc: [
      "We help potential customers discover your business by improving your online presence. Our SEO strategies focus on achieving better search rankings and converting qualified visitors into genuine inquiries."
    ]
  },
  {
    icon: Target,
    title: "Support More Conversions",
    desc: [
      "We optimize your service pages, calls to action, and website experience to help visitors understand your offerings, find relevant information, and take the desired action."
    ]
  },
  {
    icon: BarChart3,
    title: "Measure What Matters",
    desc: [
      "We monitor key performance metrics, including organic visibility, website traffic, keyword rankings, landing page performance, and lead activity. These insights guide ongoing SEO improvements and keep our strategy aligned with your business objectives."
    ]
  },
];

export const seoResultsContent = {
  label: "SEO Measurable Growth",
  heading: "SEO Company in Miramar Florida Focused on Measurable Growth",
  intro: [
    "Search engine optimization ought to be in service of real goals of business, and not simply helping to rank higher. Geekonomy links search optimization with metrics that allow you to see if your site is truly more exposed, and it is appearing to the people that make a difference.",
  ],
  card: Items,
} satisfies IconCardLayout;