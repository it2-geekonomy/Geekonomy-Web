import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  MapPin,
  StickyNote,
  Settings,
  Link,
  FileText,
} from "lucide-react";

export const Items = [
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Enhance how you rank for local searches using Google Business Profile optimization, local landing pages, citations, review signals and other local SEO factors."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "We optimize all major pages for search (search intent, target key-word, overall heading tags and body copy, metadata, internal links etc. and the overall flow of the content for maximum discoverability)."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "Identify problems with crawling, indexing, site architecture, page speed, mobile usability and visibility and rectify them."
    ]
  },
  {
    icon: FileText,
    title: "Content SEO",
    desc: [
      "Create and refine service pages, location pages, and supporting content to be based on keywords that your target customers are actually researching."
    ]
  },
  {
    icon: Link,
    title: "Authority Building",
    desc: [
      "Back your entire website with authority by leveraging relevant link building opportunities, local citation building, digital pr, and more lean, off-site SEO techniques."
    ]
  },
];

export const strategyContent = {
  label: "SEO Strategy",
  heading: "A Complete SEO Strategy for Henderson Businesses",
  intro: [
    "To achieve a powerful SEO campaign, keywords alone will not do it. Our SEO Company Henderson NV approach is to utilize a mixture of technical enhancements, quality content, local optimization, and link-building to build up a strong foundation that will result in consistent organic growth."
  ],
  card: Items
} satisfies IconCardLayout;
