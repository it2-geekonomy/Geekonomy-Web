import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Funnel,
  Search,
  Target,
  Users,
  Rocket,
} from "lucide-react";

export const whySpecializedItems = [
  {
    icon: Search,
    title: "Reach Customers Searching for Logistics Services",
    desc: "Potential customers might be looking for freight companies, 3PL, warehousing, transportation, or a specialized logistics company. If you rank highly for the right types of searches, you can increase the chance of your company being found by logistics buyers when they need what you offer.",
  },
  {
    icon: Target,
    title: "Compete in a Crowded Logistics Market",
    desc: "Developing a tailored approach enables your company to stand out from other logistics firms and strengthens your unique value proposition. Search engine optimization, content strategies, paid advertising, and conversion rate optimization can all be used in tandem to establish your awareness for those products and markets that are most important for your business.",
  },
  {
    icon: Funnel,
    title: "Generate Qualified Leads, Not Just Website Traffic",
    desc: "Traffic will not grow a logistics business. Your digital marketing efforts must bring high-quality leads to your site and then orient those visitors toward taking the right actions such as getting a quote, calling your team, or connecting with complementary businesses.",
  },
  {
    icon: Users,
    title: "Support Longer B2B Buying Journeys",
    desc: "Decisions in logistics may include a lot of partners, requirements for the service, location, pricing aspect, and continual review, particularly when dealing with 3PLs. Maintaining visibility of your company during that journey requires elements like continued access to search, relevant content, targeted landing pages, and measurable campaigns, all aligned with best practices in the logistics landscape.",
  },
  {
    icon: Rocket,
    title: "Turn Digital Visibility Into Business Growth",
    desc: "The key to Geekonomy is aligning marketing activity with results. This isn't about higher rankings or a boatload of clicks – it's about building a digital marketing system that delivers quality opportunities to your logistics business while ensuring on-time delivery.",
  },
];

export const specializedContent = {
  label: "WHY SPECIALIZED",
  heading: "Why Logistics Companies Need a Specialized Digital Marketing Strategy",
  intro: [
    "More and more logistics customers surf the Internet to find a transportation, freight, warehousing, or 3PL provider. Your company’s visibility in the digital world helps you be found when your target audience hunts for the logistics services you provide, keeping your brand top-of-mind.",
    "But digital is not enough for logistics marketing. To succeed in the logistics industry, you must specify the services, the locations, the industries, the needs, the buyers, and convert website visitors into quote requests and qualified sales opportunities through effective digital marketing for logistics.",
  ],
  card: whySpecializedItems,
} satisfies IconCardLayout;
