import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Funnel,
  Settings,
  Target,
  Layers,
  Eye,
  Monitor,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Industry-Focused Strategy",
    desc: ["Carry out efficient online promotions of paving concepts designed for your potential clients so that you will come up on the first page of search results.",
      "Create campaigns based on paving consumers buying and searching behaviors and innovative marketing ideas."
    ]
  },
  {
    icon: Layers,
    title: "SEO + PPC Integration",
    desc: ["Together with both SEO and PPC initiatives in your online marketing as paving contractors.", 
      "If integrated will make your marketers strong in your online presence.: Merge free and paid search.", 
      "In this way, you can take different opportunities throughout a process and take advantage of customer demand."
    ]
  },
  {
    icon: Settings,
    title: "Specifically designed Stratergy",
    desc: ["Will produce marketing initiatives specifically designed for paving contractors will be more successful in connecting with your target market in the paving business via an optimized Google Business Profile.",
      "Enhance your company‘s visibility in the locations where you want your paving services to be found."
    ]
  },
  {
    icon: Monitor,
    title: "Conversion-Focused Websites",
    desc: ["In online paving contractor marketing is vital to the facilitation of customer progression through the buying process.",
      "Convert more visitors into calls, quote requests and quality opportunities."
    ]
  },
  {
    icon: Eye,
    title: "Transparent reporting",
    desc: ["In your online marketing for paving contractors is vital to establishing trust with clients.",
      "Measure the success of your marketing by understanding your lead and conversion metrics to make the most of your online marketing for paving."
    ]
  },
  {
    icon: Funnel,
    title: "Lead-Focused Campaigns",
    desc: ["Our campaigns plan to generate best quality leads for paving through online marketing efforts targeted by a marketing expert.",
      "Please consider marketing efforts that can generate the right kind of leads for your paving business through tested marketing techniques, not simply traffic and impressions."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy for Paving Marketing?",
  intro: ["A paving company can‘t do marketing just once in a while, it should be a marketing company that takes care of your marketing agenda. Geekonomy will prepare an online marketing plan according to your services, areas, competitors, lead-generation goals, and contractor marketing guidelines."],
  card: WhyGeekonomyItems,
} satisfies IconCardLayout;
