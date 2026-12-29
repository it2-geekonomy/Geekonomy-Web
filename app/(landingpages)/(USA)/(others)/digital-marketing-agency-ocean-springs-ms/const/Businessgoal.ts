import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import { 
  Target,  
  Rocket, 
  BarChart3,
  Search, 
  TrendingUp, 
} from "lucide-react";

export const steps = [
  {
    icon: Target,
    title: "Want More Local Leads?",
    desc: [
      "Use local SEO, optimize your Google Business Profile, engage in targeted paid search, and develop dedicated landing pages all designed with conversions in mind to connect with customers searching for what you do."
    ]
  },
  {
    icon: Search,
    title: "Want More Organic Traffic?",
    desc: [
      "Develop a long-term search visibility plan via technical SEO, search-intent research, semantic content, internal linking and a site architecture that communicates your expertise to search engines."
    ]
  },
  {
    icon: Rocket,
    title: "Launching a New Business?",
    desc: [
      "Build a professional website, position yourself clearly, optimize for local search, provide content and offer targeted advertising to generate initial visibility and enquiries."
    ]
  },
  {
    icon: TrendingUp,
    title: "Competing With Established Businesses?",
    desc: [
      "Find out where competitors are competing and where the opportunity exists. Competitive research, SEO, content, local search and paid campaigns to enable your business to compete for high-value searches."
    ]
  },
  {
    icon: BarChart3,
    title: "Looking for Better Marketing ROI?",
    desc: [
      "We‘re no longer only measuring success by screen impressions or clicks. We measure marketing activity to differentiated actions including; calls, enquiries, quotes, qualified leads and customers."
    ]
  },
];

export const goalsContent = {
  label: "Business Goal",
  heading: "Build a Digital Marketing Strategy Around Your Business Goals",
  intro: [
    "No one digital marketing formula fits all businesses of Ocean Springs. A local service biz requires more powerful Google Maps prominence and leads, a mature biz functions need SEO, paid search, content & conversion rate optimization consolidation.",
    "The goal of Geekonomy is to do exactly what you want to do, and map out a strategy by doing just that.",
  ],
  card: steps,
  cta: {
    title: "Not sure where to start?",
    description: "Grow your Ocean Springs business with a digital marketing strategy built around your goals. From SEO and Google Ads to social media and lead generation, we help you reach more customers and drive sustainable growth.",
    buttonText: "Get a Free Plan",
  },
} satisfies IconCardLayout;
