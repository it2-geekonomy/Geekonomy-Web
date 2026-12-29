import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Target,
  MapPin,
  Phone,
  Funnel,
  StickyNote,
  ChartColumnIncreasing,
} from "lucide-react";

export const RealGoalItems = [
  {
    icon: StickyNote,
    title: "More Estimate Requests",
    desc: ["Help potential customers who are researching and comparing options for their new windows and doors easily request a quote.",
    ],
  },
   {
    icon: Phone,
    title: "More Qualified Calls",
    desc: ["Link your business to target customers searching for your exact services.",
    ],
  },
  {
    icon: MapPin,
    title: "Improved local visibility",
    desc: ["Enhance your visibility in the searches that matter in your target cities and service areas.",
    ]
  },
  {
    icon: Funnel,
    title: "Website Conversion",
    desc: ["A good digital marketing agency will help you increase conversions by making your website clear, engaging, and easy to use, with strong benefits and solid calls to action."
    ]
  },
  {
    icon: Target,
    title: "Lead Quality",
    desc: ["Ensure that you target relevant searches and prospects who are genuinely searching for window/door solutions.",
    ]
  },
  {
    icon: ChartColumnIncreasing,
    title: "Measurable Growth",
    desc: ["Monitor the activities your marketing produces so you can determine what is working and what isn’t."
    ]
  },
];

export const goalContent = {
  label: "The Real Goal",
  heading: "Turn More Window & Door Searches Into Leads",
  intro: [
    "What your goal isn’t necessarily to increase traffic to your site, but to optimize your marketing performance for better conversions. You need homeowners that are actively looking for a window or door project to get in touch with your business through targeted social media platforms.",
    "Geekonomy sharpens your marketing by emphasizing high-intent searches, local appeal, targeted advertising, and conversion optimization, paving a smoother transition from search to lead. We analyze the entire customer journey that starts with the search engine query and ends with the homeowner requesting an estimate."
  ],
  card: RealGoalItems
} satisfies IconCardLayout;
