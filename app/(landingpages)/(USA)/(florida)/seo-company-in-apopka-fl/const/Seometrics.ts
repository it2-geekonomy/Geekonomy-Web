import {
  MapPin,
  PhoneCall,
  MousePointerClick,
  RefreshCw,
  TrendingUp,
  Eye
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: TrendingUp,
    title: "Organic Traffic",
    desc: [
      "Organic traffic illustrates the volume of users who land on your website through non-paid search. You can study the overall traffic patterns to see if your best optimized pages are reaching an increase in visitors.",
    ]
  },
  {
    icon: Eye,
    title: "Search Visibility",
    desc: [
      "We track keyword performance and search visibility so we can see how your most valuable pages are performing for relevant search terms. This can also highlight pages that are reporting for being looked for that could have a stronger presence."
    ]
  },
  {
    icon: MapPin,
    title: "Local Search Performance",
    desc: [
      "Local search is one component of the overall picture for companies serving customers in this area, Apopka. We analyze identified local search signals and performance metrics to see how well your business is reaching its geographic audience."
    ]
  },
  {
    icon: MousePointerClick,
    title: "Website Engagement",
    desc: [
      "Traffic gains significance when visitors actually interact with your website. Data on page views, interaction, the landing page, and actions can shed light on what the visitors are doing."
    ]
  },
  {
    icon: PhoneCall,
    title: "Leads and Conversions",
    desc: [
      "For most companies the bottom line for SEO is a way to open up opportunities for growth. When we can measure it, we rank on conversions achieved through organic search such as contact form submissions, phone calls, request for quotes, etc."
    ]
  },
  {
    icon: RefreshCw,
    title: "Ongoing Optimization",
    desc: [
      "Search engine optimization reporting is most useful when the reports are used to guide future decisions. Geekonomy examines its data to be able to determine the following: Which pages need to be improved, what content opportunities should be focused on, and what technical and on-site factors may need additional optimization."
    ]
  }
];

export const seoMetricsContent = {
  label: "SEO Metrics",
  heading: "Measure Your SEO Performance",
  intro: [
    "Rankings are just one of many metrics that SEO performance should be measured by. Geekonomy will keep track of many different metrics so you can see how well your website performs in organic search and where further opportunities exist.",
  ],
  card: Items,
  bottom: [
    "When you track several different areas of search performance, an Apopka FL SEO company can go further than ranking reports to measure the impact of organic search on your overall digital marketing objectives.",
  ],
} satisfies IconCardLayout;
