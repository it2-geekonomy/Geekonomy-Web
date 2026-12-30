import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Search,
  MapPin,
  Target,
} from "lucide-react";

export const Items = [
  {
    icon: Search,
    title: "Reach Customers Searching for Your Services",
    desc: [
      "Your potential customers could already be searching for the type of products or services that you have on offer. Our SEO strategy is based around finding such valuable search opportunities and optimizing your website for those visitors at the critical point in their search."
    ]
  },
  {
    icon: MapPin,
    title: "Build Stronger Local Search Visibility",
    desc: [
      "Local search visibility can be significant for companies operating in and around the Enfield region looking to target potential customers. We work to improve crucial on-site elements and local signals to give your website a boost across prevalent location searches."
    ]
  },
  {
    icon: Target,
    title: "Turn Organic Traffic Into Leads",
    desc: [
      "Search ranking is only one piece of a smart SEO strategy. Geekonomy analyzes your website‘s architecture, content, calls to action and usage experience so that available prospects know how to reach your company, ask for a quote or do whatever else you really want them to do."
    ]
  },
];

export const mattersContent = {
  label: "SEO Matters",
  heading: "SEO Services Built for Enfield, CT Businesses",
  intro: [
    "All good SEO should be designed around how your customers actually search for businesses in your area. Geekonomy offers bespoke SEO campaigns, which enable businesses to build on their visibility within the relevant Google results pages, while simultaneously developing an experience on the website that will convert visitors into new customers."
  ],
  card: Items
} satisfies IconCardLayout;
