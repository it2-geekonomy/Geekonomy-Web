import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Funnel,
  Settings,
  Target,
  Layers,
  Eye,
  Phone,
  MapPin,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Industry-Centered Strategy",
    desc: ["Marketing targeted to the needs of consumers of windows and doors based on their product, service, search habits, and purchase path is crucial for generating high-quality leads for business owners."
    ]
  },
  {
    icon: Phone,
    title: "lead-centered campaigns",
    desc: ["We will concentrate on calls, RFQs, form submissions, and qualified opportunities rather than drives and impressions, focusing on generating qualified leads for window and door contractors."
    ]
  },
  {
    icon: Layers,
    title: "SEO + PPC",
    desc: ["A combination of genuine long-term organic visibility and focused paid search will be used to target demand in the purchase path."
    ]
  },
  {
    icon: MapPin,
    title: "Local Search",
    desc: ["Build your presence in the zones of the map in which your company is ultimately interested in generating business."
    ]
  },
  {
    icon: Funnel,
    title: "Conversion-Focused",
    desc: ["Implement strategies that are specifically designed to optimize lead conversion and drive business growth. Make improvements to your website and landing pages in order to convert more targeted visitors into high-quality leads."
    ]
  },
  {
    icon: Eye,
    title: "Complete visibility on tracking",
    desc: ["Identify, measure, and manage activities that you are running against your campaign goals in your internet marketing strategy."
    ]
  },
  {
    icon: Settings,
    title: "Investment Optimization",
    desc: ["Focus on refining your digital marketing campaigns to maximize returns and enhance lead generation. Use campaign, lead, and other data points to optimize your process continually."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy for Window & Door Marketing?",
  intro: [
    "Your marketing must be designed to deliver the right amount of leads and sales rather than meaningless KPIs which boost the figures on the report but do not actually improve the performance of your business.",
    "Geekonomy integrates industry-specific strategy with SEO, paid advertising, local search, and conversion optimization to develop a window and door customer-centric marketing approach."
  ],
  card: WhyGeekonomyItems
} satisfies IconCardLayout;
