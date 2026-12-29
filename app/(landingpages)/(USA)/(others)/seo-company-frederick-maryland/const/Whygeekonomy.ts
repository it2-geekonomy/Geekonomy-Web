import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Target,
  Search,
  Settings,
  Eye,
  MapPin,
  Rocket,
  TrendingUp,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "A Strategy Built Around Your Business Goals",
    desc: [
      "Each business has a distinct search environment. We will pinpoint the obstacles preventing your website from ranking where it should, identify where your competitors are capturing market share and determine which opportunities will work hardest to grow your business."
    ]
  },
  {
    icon: Rocket,
    title: "SEO Focused on Traffic, Leads, and Growth",
    desc: [
      "Top rankings on the search engines are not everything. We emphasize on bringing the appropriate visitors to your site and also making the navigation path from the search results to your website, inquiry and the customer more easier and convenient."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO That Creates a Stronger Foundation",
    desc: [
      "A well-structured website enables search engines to better understand your web pages and to easily browse your entire website. We fix technical concerns that impact crawling and indexation, usability and surfing performance, mobile usability and organic visibility."
    ]
  },
  {
    icon: MapPin,
    title: "Local SEO That Strengthens Your Frederick Visibility",
    desc: [
      "If your business operates in Frederick and the local surrounding areas, showing up in local search results can directly affect calls, visits, and enquiries. Our formula blends local optimization, pertinent content, and authority boost tactics to get your business showing up for the precise searches you want."
    ]
  },
  {
    icon: Search,
    title: "Content That Builds Search Relevance",
    desc: [
      "We build content based on the topics, questions, services, and search intent that is important to your customers. Rather than writing content solely for the purpose of optimizing keywords we develop valuable pages that enhance your site‘s thematic relevance for all important areas."
    ]
  },
  {
    icon: Eye,
    title: "Data-Driven SEO With Transparent Progress",
    desc: [
      "You want to understand what your investment in SEO is delivering. We measure performance throughout and crucially for any long-term SEO campaign as performance indicators are critical; so this helps us to understand the changes in search visibility; quantify the opportunities and use this information to advance your SEO strategy accordingly."
    ]
  },
  {
    icon: TrendingUp,
    title: "A Long-Term Approach to Sustainable Growth",
    desc: [
      "Search Engine Optimization is not an overnight process. If you‘re looking for a Frederick SEO firm to help you conquer your local area, or a more comprehensive organic search plan, Geekonomy is committed to sustainable visibility, targeted traffic and long-term growth rather than short-term SEO."
    ]
  }
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Businesses Choose Geekonomy SEO Company",
  intro: [
    "Your decision to use an SEO partner is a decision to work toward a long-term growth strategy for your site. Geekonomy is planning search visibility that will support tangible business objectives – not just force fat margins out of unprofitable keywords.",
    "We improve your technical SEO, local search engine visibility, content, relevance and authority to build your foundation for long-term organic growth. Each campaign is evaluated in terms of your industry, the competition, your prospective customers and your market opportunity."
  ],
  card: WhyGeekonomyItems
} satisfies IconCardLayout;
