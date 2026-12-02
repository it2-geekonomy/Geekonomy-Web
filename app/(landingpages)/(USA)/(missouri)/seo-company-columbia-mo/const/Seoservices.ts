import {
  MapPin,
  Settings,
  FileText,
  Link,
  StickyNote,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Help make your business visible for relevant local searches and to enhance visibility in Google Maps and local search result pages by optimizing your online presence through actions such as Google Business Profile optimization, local citations, reviews, location signals and locally relevant landing pages."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "Search Engine Optimization This is where we take the keywords your prospect will use to research your industry, company and services, then focus and optimize your website around them. We improve your page architecture, heading tags, internal link structure, title tags, meta descriptions, service pages content etc."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "Some technical problems may affect the crawling, indexing or ranking of important pages. We focus on issues related to the architecture of the website, its crawlability, its mobile performance, page speed, Core Web Vitals, canonical URLs, and structured data."
    ]
  },
  {
    icon: FileText,
    title: "Content SEO",
    desc: [
      "Create valuable, service centered content through various formats that supports and ranks for your most targeted search terms and helps to answer the questions your prospective customers are asking. Everything is created with search intent and opportunities in Columbia as their focus, not just for the sake of content volume."
    ]
  },
  {
    icon: Link,
    title: "Link Building & Authority",
    desc: [
      "Relevant, high quality links can boost your website authority and help to increase stronger organic visibility. Our focus is on relevant authority by quality link opportunities and outreach to better competitors research."
    ]
  },
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "SEO Services for Columbia, MO Businesses",
  intro: [
    "An effective SEO campaign will drive targeted traffic to your website; targeted traffic being people who are searching for what you offer. Geekonomy integrates local and organic SEO to increase the visibility of your business on the searches that matter most to your business in Columbia, MO.",
  ],
  card: Items,
} satisfies IconCardLayout;