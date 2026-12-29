import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Phone,
  MousePointer2,
  ALargeSmall,
  Rocket,
  MapPin,
  Funnel,
} from "lucide-react";

export const Items = [
  {
    icon: ALargeSmall,
    title: "Keyword Visibility",
    desc: [
      "Track the performance of your key landing pages for relevant search terms and look for chances to bump up your rankings."
    ]
  },
  {
    icon: Rocket,
    title: "Organic Traffic",
    desc: [
      "Monitor shifts in traffic that result from searches, and learn which pages and areas are drawing in users."
    ]
  },
  {
    icon: MousePointer2,
    title: "Search Impressions & Clicks",
    desc: [
      "Keep track of your web site ranking and number of visits to the pages coming from search engines through researching and then meeting the needs of search engines."
    ]
  },
  {
    icon: MapPin,
    title: "Local Rankings",
    desc: [
      "Monitor visibility for Henderson and location-based searches where local intent applies."
    ]
  },
  {
    icon: Phone,
    title: "Leads & Conversions",
    desc: [
      "Monitor the number of form submissions, calls, leads, and other measurable actions that suggest visitors are moving to the next stage."
    ]
  },
  {
    icon: Funnel,
    title: "Ongoing Optimization",
    desc: [
      "SEO is an ongoing task.We use the reporting data to center Around those areas that need improvement using insights gained from the reports and adapt the strategy over time, monitoring the changes in search patterns."
    ]
  },
];

export const metricsContent = {
  label: "Metrics",
  heading: "Know What Your SEO Investment Is Doing",
  intro: [
    "Which metrics are we following? The SEO result must be clear and shouldn‘t be so hard to understand. Not only rankings, but any search and business metrics should be fitted to measure your website's evolution over a long time.",
    "With your SEO Company Henderson NV, Geekonomy uses the provided performance data to help identify opportunities, track improvements and optimize the SEO strategy as your campaign progresses."
  ],
  card: Items
} satisfies IconCardLayout;
