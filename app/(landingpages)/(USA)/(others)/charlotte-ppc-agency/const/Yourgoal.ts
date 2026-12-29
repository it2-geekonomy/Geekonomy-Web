import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  MapPin,
  Phone,
  Box,
  Users,
} from "lucide-react";

export const items = [
  {
    icon: Phone,
    title: "Lead Generation",
    desc: "Create qualified leads from people actively looking for your offerings. Campaigns can be optimized using calls, form submissions, consultations, bookings, and other meaningful conversions.",
  },
  {
    icon: Box,
    title: "Ecommerce Sales",
    desc: "Utilize the powerful targeting capabilities to drive high-intention traffic to your e-commerce site. Also optimize your campaigns for product searches, product purchases, revenue, as well as ad spend. Product advertising, in particular, helps you connect products to potential buyers.",
  },
  {
    icon: MapPin,
    title: "Local Business Growth",
    desc: "Target customers seeking businesses or services in Charlotte metro and surrounding markets. By using a combination of geo-targeting, local search intent, location-oriented messaging, and conversion tracking, we put your ad dollars in the markets that count.",
  },
  {
    icon: Users,
    title: "B2B & Professional Services",
    desc: "Identify prospects and decision-makers looking for that niche. Pay-per-click (PPC) campaigns can deliver commercial-sounding keywords and customized messaging to prospects further along in the purchase funnel.",
  },
];

export const goalsContent = {
  label: "BUILT AROUND YOUR GOALS",
  heading: "PPC Campaigns Built Around Your Business Goals",
  intro: ["Each business has its own reason for investing in paid advertising. For the Geekonomy PPC system, we create a system designed to deliver the result you want, whether it be more local leads, more online sales, or higher-end prospects."],
  card: items,
  cta: { title: "Running ads already?", description: "We can audit your existing Google Ads account and find quick wins before optimizing.", buttonText: "Get an Ad Audit" },
} satisfies IconCardLayout;
