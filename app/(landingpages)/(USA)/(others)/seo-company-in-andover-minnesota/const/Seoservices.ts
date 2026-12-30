import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  MapPin,
  Settings,
  FileText,
  Link,
  ALargeSmall,
  StickyNote,
} from "lucide-react";

export const Items = [
  {
    icon: ALargeSmall,
    title: "Keyword Research",
    desc: [
      "Selecting the relevant search terms - We analyze your services, location, competition, and potential customers intent to select the right search terms and help your web site target the searches that carry real business value."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "We optimize page titles, headings, content, URLs, internal links and other on-page factors to make it easier for search engines to understand your site and services."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "We identify technical issues that may impact crawling, indexing, performance of the site, and user experience. Sometimes our process may involve enhancing site structure, Core Web Vitals, mobile usability and other technical aspects."
    ]
  },
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "We enhance your local search presence so potential customers can find your business in search results for related location-based searches, as well as in Google Search and Maps."
    ]
  },
  {
    icon: FileText,
    title: "Content SEO",
    desc: [
      "Develop and maximize valuable content on your services, with your customers' questions and on related search terms. We focus on creating a topical relevance and making useful information available to provide your potential clients with the basis to act."
    ]
  },
  {
    icon: Link,
    title: "Link Building",
    desc: [
      "We focus on work towards relevant, quality backlinks that have the potential to build authority and gain consistency in the long term organic visibility."
    ]
  },
];

export const servicesContent = {
  label: "SEO Services",
  heading: "Complete SEO Services for Andover Businesses",
  intro: [
    "To succeed in the search engines, isn‘t about keywords alone. Geekonomy brings together on-site, content marketing, local optimization and authority signals to build a better search profile for your Andover business."
  ],
  bottom: [
    "Offers a combination of these services and thereby provides your enterprise with a comprehensive SEO base rather than a one-sided optimization approach."
  ],
  card: Items
} satisfies IconCardLayout;
