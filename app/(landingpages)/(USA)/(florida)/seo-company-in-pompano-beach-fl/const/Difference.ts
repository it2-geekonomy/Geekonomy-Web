import {
  MapPin,
  Brain,
  Layers,
  ChartColumnIncreasing,
  TrendingUp,
  Target,
} from "lucide-react";

export const Items = [
  {
    icon: Brain,
    title: "Strategy Before Execution",
    desc: [
      "Initial research into your business, services, target market, competition and existing search profile. This research allows us to select the opportunities that are worth pursuing and the areas to focus in the campaign.",
    ]
  },
  {
    icon: MapPin,
    title: "Local Search Intent",
    desc: [
      "However, not all words carry equal weight. We are more interested in what our prospects are searching for and where location plays a role in shaping their search. This allows us to develop content and optimization techniques that truly cater to local demands."
    ]
  },
  {
    icon: Layers,
    title: "Content and Technical SEO Together",
    desc: [
      "Excellent content is most effective when paired with a solid foundation of technical optimization. At Solid Cactus, we provide a combination of targeted, useful content and technical enhancements to help search engines crawl, understand, and index your pages properly."
    ]
  },
  {
    icon: Target,
    title: "Conversion Optimization",
    desc: [
      "Driving someone to your website is just one facet of the customer journey. We look at page structure, messaging, calls to action, navigation and all of the other pieces that contribute to capturing relevant visitors and turning them into inquiries and customers."
    ]
  },
  {
    icon: ChartColumnIncreasing,
    title: "Continuous Measurement",
    desc: [
      "SEO is a continual process. We track the results, assess changes in search visibility, look for new opportunities and improve the strategy based on the data we have at our disposal, as well as your business goals."
    ]
  },
  {
    icon: TrendingUp,
    title: "Long-Term Organic Growth",
    desc: [
      "We focus entirely on creating sustainable long-term search visibility and are not in the business of providing quick “rank bloats” or jumping the gun. The continuous improvement of your website, content, local authoritative footprint and search relevance will lay down the foundation for your business‘s sustainable organic growth."
    ]
  },
];

export const differenceContent = {
  label: "Difference",
  heading: "What Makes Our SEO Approach Different?",
  intro: [
    "The local SEO campaign is effective when it has a strategy that ties the search results directly to your customers’ needs. We, at Geekonomy, aim at providing a solid foundation for all aspects of your website and local SEO, instead of leaning on one optimization technique.",
  ],
  card: Items,
} satisfies IconCardLayout;
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
