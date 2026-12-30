import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Funnel,
  ChartColumnIncreasing,
  Settings,
  Target,
  Rocket,
  StickyNote,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Strategy Before Execution",
    desc: ["We don’t start with a tick list of marketing activities. We start by getting you clear about your business, your customers, your market, your competitors, the customer experience, and your growth agenda.",
    "This enables us to identify those activities that are worth pursuing and those that will not be of any value to you."
    ]
  },
  {
    icon: StickyNote,
    title: "One Growth System Instead of Disconnected Services",
    desc: ["Integrated for SEO, paid advertising, content, social media management, and conversion optimization, the results can be exponentially greater.",
      "Rather than dealing with each channel separately, we align them across shared audiences, messaging, offers, conversion pathways, and performance objectives."
    ]
  },
  {
    icon: Rocket,
    title: "Brand + Performance",
    desc: ["Performance marketing may bring about short-term demand, but a good brand takes time to build familiarity and trust.",
      "The power of momentum: links your brand positioning and messaging to acquisition campaigns to ensure that your business isn’t just clicking but gains recognition and a more compelling reason for consumers to buy."
    ]
  },
  {
    icon: Settings,
    title: "Marketing + Technology",
    desc: ["All of this is included in your marketing infrastructure: Your website, landing pages, analytics, tracking, integrations, and digital experiences that drive ROI.",
      "Since Geekonomy packs marketing into a technology solution, we can dig deeper than campaigns and examine the digital ecosystem that shapes the ways in which your customers find you, engage with you, and convert."
    ]
  },
  {
    icon: Funnel,
    title: "Focus on Qualified Leads, Not Vanity Metrics",
    desc: ["Traffic, impressions, followers, and rankings can be indicators of progress. However, they do not necessarily equate to growing your business.",
      "We track the key information that pertains to your specific goals (e.g., qualified enquiries, conversion rates, the cost of a customer, sales potential, sales generated, return on your marketing investment)."
    ]
  },
  {
    icon: ChartColumnIncreasing,
    title: "Built for Continuous Growth",
    desc: ["Customer behavior, competition, platforms, and search are always evolving and changing the face of digital marketing.",
      "In our approach, we employ continuous measurement and optimization to eliminate what is not working, establish what is working, and scale up opportunities with greater business viability through leading digital marketing company strategies."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as Your Digital Marketing Company in Jaipur?",
  intro: [
    "Selecting a digital marketing partner is not just about selecting an agency to do SEO, Google AdWords, Social media, or content; it’s about finding the best digital marketing company that aligns with your goals. The question is whether these activities are associated with your business strategy and can generate results that contribute to your growth and success.",
    "Geekonomy combines strategic thinking with professional digital marketing to drive results.. Brand identityTechnology and digital marketing are essential for implementing proven SEO strategies effectively. to inform a new, more connected approach to growth through responsive digital marketing strategies."
  ],
  bottom: [
    "The purpose isn’t about boosting your company’s visibility on the web. The objective is to create the digital growth system where visibility becomes attention, attention becomes qualified leads, and leads become customers."
  ],
  card: WhyGeekonomyItems
} satisfies IconCardLayout;
