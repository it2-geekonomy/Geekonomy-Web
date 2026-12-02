import {
  MapPin,
  Map,
  Target,
  ScanEye,
  CircleUserRound,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: CircleUserRound,
    title: "Google Business Profile Optimization",
    desc: [
      "Optimize your business data, categories, services, and local importance."
    ]
  },
  {
    icon: Map,
    title: "Google Maps & Local Pack SEO",
    desc: [
      "Boost your SEO efforts to rank high in Location Based searches."
    ]
  },
  {
    icon: MapPin,
    title: "Local Citations",
    desc: [
      "Keep consistent Name, Address, Phone Number, and Category information listed on all the correct relevant directories."
    ]
  },
  {
    icon: ScanEye,
    title: "Review & Reputation Optimization",
    desc: [
      "Promote the collection of “real” customer reviews that enhance credibility."
    ]
  },
  {
    icon: Target,
    title: "Local Keyword Targeting",
    desc: [
      "Know what service-related search queries lift customers in Palm Harbor and optimize for them."
    ]
  },
];

export const localSeoContent = {
  label: "Local SEO Services",
  heading: "Local SEO Services for Palm Harbor Businesses",
  intro: [
    "Local SEO puts your business front and center whenever your potential customers in the area look for products or services that you offer. Geekonomy develops local search plans that increase your visibility on Google Search and Maps and improves how prospective customers find, review and reach your business.",
    "Our **SEO company Palm Harbor FL** services can include:",
  ],
  card: Items,
  bottom: [
    "We, as a **Palm Harbor SEO company**, bring those local signals into your web presence and SEO campaign to build a tougher, more cohesive profile in local search.",
  ],
} satisfies IconCardLayout;