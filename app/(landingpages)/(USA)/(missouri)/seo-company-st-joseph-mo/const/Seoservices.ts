import {
  MapPin,
  Settings,
  FileText,
  Link,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO & Google Maps",
    desc: [
      "Enhance your online presence with Google Business Profile Optimization and increase your search visibility for local searches using local keywords, citations, review signals, and geo-targeted tactics that will bolster your local search footprint in St. Joseph."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "A solid SEO foundation helps search engines crawl, interpret, and index your site more effectively. We resolve technical barriers such as site architecture, page speed, mobile usability, crawling and indexing, and more."
    ]
  },
  {
    icon: FileText,
    title: "SEO Content & Keyword Strategy",
    desc: [
      "By analyzing the searches your prospects are conducting we build our content to match their true search intent. Using everything from service pages, local content and commercial keywords we ensure your website attracts more potential customers."
    ]
  },
  {
    icon: Link,
    title: "Authority & Link Building",
    desc: [
      "Strong, relevant links are an essential part of building authority and visibility within search results. Our strategy is built around establishing quality signals that ultimately deliver for your website in the long term rather than low-value link building."
    ]
  },
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "SEO Services Built for St. Joseph Businesses",
  intro: [
    "Your customers are already searching for what you offer online. Our SEO services are how you get found when they do. We get you found in Google maps, the local results as well as the traditional organic listings.",
  ],
  card: Items,
  bottom: [
    "As a St. Joseph SEO Company, Geekonomy offers these services in a unified approach that will increase your local visibility and bring quality targeted traffic to your site.",
  ],
} satisfies IconCardLayout;