import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Funnel,
  Phone,
  Search,
  DollarSign,
  Rocket,
  Box,
} from "lucide-react";

export const MeasurableGrowthItems = [
  {
    icon: Phone,
    title: "Qualified Leads",
    desc: "Determine the extent to which interested prospects are reaching you through your website, search campaigns, landing pages, or other marketing venues to identify their pain points.",
  },
  {
    icon: Box,
    title: "Quote Requests",
    desc: "Count the number of qualified prospects that take a significant step toward doing business with you (such as requesting pricing or a service quote).",
  },
  {
    icon: Search,
    title: "Organic Visibility",
    desc: "Track your logistics company’s performance for lucrative commercial searches that reflect your service areas, locations, industries, and target markets.",
  },
  {
    icon: DollarSign,
    title: "Cost Per Lead",
    desc: "Already aware of how your marketing spend is translating into incremental opportunities and places to improve campaigns.",
  },
  {
    icon: Funnel,
    title: "Conversion Rate",
    desc: "Assess how well your site and its landing pages convert the right visitors into inquiries, quote requests, calls, and other desired actions to improve your brand awareness.",
  },
  {
    icon: Rocket,
    title: "Revenue Opportunities",
    desc: "Link marketing leads generated to your sales process to gain insights into where your prospects are coming from and which campaigns are generating potential revenue.",
  },
];

export const growthContent = {
  label: "Measurable Growth",
  heading: "Results That Matter to Logistics Businesses",
  intro: ["Digital marketing will have to help produce real business growth, not by producing impressions, clicks, or traffic figures, but by addressing market trends and pain points relevant to industrial marketing. Geekonomy will display only those numbers that indicate your marketing efforts are bringing in the right kind of customers, creating real sales opportunities, and enhancing your industrial marketing strategies."],
  card: MeasurableGrowthItems,
  bottom: ["Our mission is straightforward: convert digital visibility into qualified leads that enable the growth of a sustainable logistics business. Building a sustainable logistics business requires a strong focus on effective marketing for logistics companies that emphasize eco-friendly practices and on-time delivery."],
} satisfies IconCardLayout;
