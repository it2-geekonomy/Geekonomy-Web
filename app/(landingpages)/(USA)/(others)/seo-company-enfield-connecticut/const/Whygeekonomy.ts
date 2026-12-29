import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Eye,
  MapPin,
  FileText,
  ChartColumnIncreasing,
  Settings,
  Brain,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: FileText,
    title: "Customized SEO Strategies",
    desc: [
      "Every business has its own unique search landscape. We develop search engine optimization campaigns based on your services, customers, competitors, and business growth goals, not just a cookie-cutter approach."
    ]
  },
  {
    icon: MapPin,
    title: "Local Search Understanding",
    desc: [
      "If your Business is selling to Enfield customers, you require more than generic SEO. Geekonomy takes into account local search ‘intent’ and local relevancy when designing strategies to connect your Business to Enfield consumers searching for your services."
    ]
  },
  {
    icon: Settings,
    title: "SEO and Conversion Strategy",
    desc: [
      "Getting visitors to your website is only the first step. We look at how your landing pages, messaging, navigation, calls to action, and overall experience all work together to convert targeted visitors into inquiries and customers."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Reporting",
    desc: [
      "Knowing what success looks like for your SEO campaign is essential. We provide straightforward performance reports so that you can see how the campaign is shaping up, identify areas of opportunity, and appreciate how we can continually optimize your website for maximum exposure online."
    ]
  },
  {
    icon: Brain,
    title: "Data-Driven Optimization",
    desc: [
      "Search performance may vary over time as competitors, search behavior, content, and algorithms adjust. Geekonomy employs performance tracking and continual analysis to highlight opportunities for improvement and keep your SEO campaign on track."
    ]
  },
  {
    icon: ChartColumnIncreasing,
    title: "Long-Term Growth Focus",
    desc: [
      "SEO isn‘t just a one-off task; it is an ongoing process. Our proposed work is about establishing a healthier website, broadening relevant search coverage, enhancing position locally and creating pillars for foundation that can be grown organically."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "What Makes Geekonomy Different?",
  intro: [
    "Getting an SEO partner is not about selecting a company that can even boost rankings. Your SEO technique should assist your general business objectives by bringing relevant visitors to your site, and engaging them in activities that will grow your business. Geekonomy provides tailored SEO solutions considering the type of your business, your niche and your marketplace."
  ],
  card: WhyGeekonomyItems
} satisfies IconCardLayout;
