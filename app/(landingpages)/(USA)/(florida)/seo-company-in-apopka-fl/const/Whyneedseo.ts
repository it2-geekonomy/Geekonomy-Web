import {
  MapPin,
  ChartColumnIncreasing,
  TrendingUp,
  Target,
  Monitor,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Target,
    title: "Reach Customers at the Right Time",
    desc: [
      "Search allows your business to target customers who are actively searching for your products or services. By understanding the relevant search intent and optimizing your website for it, you can open the door to reaching potential customers when they are specifically researching.",
    ]
  },
  {
    icon: MapPin,
    title: "Build Local Search Visibility",
    desc: [
      "Local companies may also find value showing up for searches with geographic intent. Making sure your website and local business information are optimized will give you a better relevance with consumers searching in and around Apopka."
    ]
  },
  {
    icon: Monitor,
    title: "Create a Stronger Online Presence",
    desc: [
      "It must also be handled by various components of your online presence, such as local, technical and on-site. To get to know your website more easily for users and search engines, You should improve to include site content, on-site, local and technical things."
    ]
  },
  {
    icon: ChartColumnIncreasing,
    title: "Support Long-Term Lead Generation",
    desc: [
      "Compared to campaigns focused only on short term traffic SEO is a long term process and can generate organic opportunities as your relevant content and authority develop. Your optimized site will continue to increase its visibility as your business evolves."
    ]
  },
  {
    icon: TrendingUp,
    title: "Complement Other Marketing Channels",
    desc: [
      "SEO can support a paid advertising campaign, social media, an email marketing campaign or other promotional activity. An optimized site would be an ideal destination for traffic from any of these activities, while supporting your business‘s ability to gain an additional channel of natural visibility."
    ]
  },
];

export const whyNeedSeoContent = {
  label: "Why Need SEO Services",
  heading: "Why Local Businesses Need SEO Services",
  intro: [
    "Consumers frequently use search engines to locate products, services, and local companies. Being visible in the organic search results can increase the chances that your business will be noticed when the consumer is researching, and may provide them the information they need to make a contact decision before they ever pick up the phone.",
  ],
  card: Items,
  bottom: [
    "In a local search fight of local Apopka SEO services, an Apopka SEO Company with experience may offer a framework that can be used to improve site visibility, better direct messaging to relevant groups of audience, and offer additional consumer insight.",
  ],
} satisfies IconCardLayout;
