import {
  MapPin,
  Search,
  Funnel,
  Rocket,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
export const Items = [
  {
    icon: Search,
    title: "Target High-Intent Searches",
    desc: [
      "We find keywords that fit both your offers and the requirements of your customers. This increases the chance that optimization efforts are invested in the searches that have the best chance to get visitors to act."
    ]
  },
  {
    icon: MapPin,
    title: "Build Location-Focused Pages",
    desc: [
      "Properly optimized location and service pages can tell search engines about your location and the location you serve. We build beneficial pages that offer real value and do not produce duplicate location pages."
    ]
  },
  {
    icon: Funnel,
    title: "Improve Conversion Opportunities",
    desc: [
      "When an organic visitor arrives at your page, you need to make it easy for them to become a lead. Simple messaging, calls to action, easy-to-navigate websites, and matching information about your services will help guide organic visitors into leads."
    ]
  },
  {
    icon: Rocket,
    title: "Track Organic Leads and Performance",
    desc: [
      "We keep an eye on key SEO indicators like organic traffic, ranking for keywords, landing page performance and conversions. This information will tell us where to improve the strategy as your campaign progresses."
    ]
  },
];

export const localLeadContent = {
  label: "SEO Local Lead",
  heading: "SEO Company in Miramar Florida for Local Lead Generation",
  intro: [
    "Getting traffic is just one step in the right direction for a good SEO strategy. The huge opportunity lies in getting your website to speak to the right people at the right time who are actively searching for what you want to sell. Geekonomy aims at building search awareness / presence around appropriate keywords with real business needs.",
  ],
  card: Items,
} satisfies IconCardLayout;