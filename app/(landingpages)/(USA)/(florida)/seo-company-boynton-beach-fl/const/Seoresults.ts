import {
  TrendingUp,
  Search,
  MapPin,
  PhoneCall,
  MousePointerClick,
  BarChart
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: TrendingUp,
    title: "Organic Traffic",
    desc: [
      "We keep track of organic website traffic to identify whether there are an increased number of business prospects finding you via Google."
    ]
  },
  {
    icon: Search,
    title: "Local Keyword Rankings",
    desc: [
      "To help determine changing trends in your search visibility and identify further opportunities, it helps to track relevant local keywords."
    ]
  },
  {
    icon: MapPin,
    title: "Google Maps Visibility",
    desc: [
      "For those concerned with local availability for their business, being listed in Google maps and in local search may be an important part of the overall picture."
    ]
  },
  {
    icon: PhoneCall,
    title: "Calls and Inquiries",
    desc: [
      "Phone calls, Contact form submissions, appointment requests and other inquiries can be tracked to determine if additional search traffic is leading to business"
    ]
  },
  {
    icon: MousePointerClick,
    title: "Website Leads",
    desc: [
      "We track specific conversion actions to observe visitors’ behavior on your website after they find your business via search."
    ]
  },
  {
    icon: BarChart,
    title: "Conversions",
    desc: [
      "In the end, the goal of any campaign is to meet the business objectives. Looking at conversions as well as traffic and rankings will tell Geekonomy which aspects of their campaign is actually providing real growth and where more work can be done."
    ]
  }
];

export const seoResultsContent = {
  label: "SEO Results",
  heading: "Track the Results That Matter",
  intro: [
    "The ones that you use to track local SEO, however, should be more than just the keyword rankings. Having the right one will give you a better idea of how your website is doing; if your local visibility is increasing, and if the search traffic you receive is actually generating business.",
  ],
  card: Items,
} satisfies IconCardLayout;