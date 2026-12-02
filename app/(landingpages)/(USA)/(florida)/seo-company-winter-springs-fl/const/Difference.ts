import {
  Brain,
  Target,
  MapPin,
  TrendingUp,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Brain,
    title: "Strategy Before Execution",
    desc: [
      "We get a complete picture of your website, the users, what you do, who you compete with, and your current visibility in search before we begin any work. This groundwork is instrumental in defining prior to the commencement of the optimization phase."
    ]
  },
  {
    icon: Target,
    title: "SEO + Conversion Optimization",
    desc: [
      "Generating organic traffic is merely half the battle. Your website must also be user-friendly and enable visitors to grasp your offering, achieve trust, and move forward efficiently."
    ]
  },
  {
    icon: MapPin,
    title: "Local + Organic Visibility",
    desc: [
      "Local business should market to location searches as well as general service searches, a combination of the two would create a more comprehensive organic presence."
    ]
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    desc: [
      "Search effectiveness is not static. An improvement in a search performance can be undermined as other competitors consistently produce fresh content, the use of search reduces or changes, or search engines readers are updated to enable newer structures and applications to be understood. Constant monitoring will enable the strategy to keep developing."
    ]
  }
];

export const differenceContent = {
  label: "Difference",
  heading: "What Makes Our SEO Approach Different?",
  intro: [
    "Combining a technical review and optimization, targeted content, local relevance and on-site conversion strategy is when SEO really excels. Geekonomy develops an effective, practical search strategy with your business, not just individual tactics.",
  ],
  card: Items,
  bottom: [
    "Being a Winter Springs seo firm Geekonomy is committed to developing an SEO system to match your business objectives while maintaining relevance, right experience and long-term organic growth.",
  ],
} satisfies IconCardLayout;