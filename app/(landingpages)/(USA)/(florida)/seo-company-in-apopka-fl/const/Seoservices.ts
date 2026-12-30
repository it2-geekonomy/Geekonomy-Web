import {
  MapPin,
  Settings,
  FileText,
  StickyNote,
  Search,
  BarChart
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Local SEO enables your company to increase its visibility for searches relevant to your geographical area. We optimize your Google Business Profile and build local citations, enhance location signals and develop relevant local content."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "Fundamental to your website are strong indications to tell the search engines what each page is about and the role that it plays. We enhance your titles, headings, URLs, content, internal links, images and other on-site elements maintaining the user experience as the top priority."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "Technical seo can create barriers for the search engines to crawl, interpret, and index your website. Our technical SEO process reviews the website for presence of onsite issues in: site structure, indexation, crawlability, mobile usability, pages speed and loading, broken links, redirects and structured data."
    ]
  },
  {
    icon: FileText,
    title: "Content Marketing",
    desc: [
      "High quality content allows your website to be found for the questions and topics your future customers are searching for. Geekonomy builds service pages, local focused content, blog articles and supplementary resources that are all created upon relevant search intent and your expert knowledge."
    ]
  },
  {
    icon: Search,
    title: "Keyword Research",
    desc: [
      "We find the relevant search terms by analyzing your business, target audience, geographical location and competition. We will not target only high search volume search terms rather than giving priority to those who will inspire quality visitors."
    ]
  },
  {
    icon: BarChart,
    title: "SEO Performance & Reporting",
    desc: [
      "Further monitoring and optimization. We continually monitor the key performance indicators, analyze the development of the search visibility and utilize the data of your campaigns in order to discover new optimization opportunities. This provides you with a better picture of how your SEO investment contributes to your online growth."
    ]
  },
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "Our SEO Services in Apopka",
  intro: [
    "It takes more than a handful of keywords for a successful SEO campaign. Geekonomy blends local, on-page, technical, and content strategies for a more powerful search presence for Apopka customers. Custom services are based on your website, industry, competition, and business goals.",
  ],
  card: Items,
} satisfies IconCardLayout;
