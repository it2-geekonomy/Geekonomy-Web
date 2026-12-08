import {
  Search,
  FileText,
  Settings,
  MapPin,
  Link,
  Target,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Search,
    title: "Local Search Intent",
    desc: [
      "We research the keywords people are searching for, understand the intent behind their searches, and identify their locations. This helps us create relevant content and landing pages that meet real customer demand."
    ]
  },
  {
    icon: FileText,
    title: "Relevant Content",
    desc: [
      "We create content that answers customers' questions, anticipates their needs, and explains your services clearly. Our approach connects your business with relevant search terms and shows potential customers how your services can help them."
    ]
  },
  {
    icon: Settings,
    title: "Strong Technical Foundation",
    desc: [
      "We ensure your website is well structured so search engines can navigate its pages, understand its content, and index it efficiently. A strong technical foundation also contributes to a better user experience."
    ]
  },
  {
    icon: MapPin,
    title: "Google Business Profile Optimization",
    desc: [
      "We help keep your Google Business Profile accurate and up to date, strengthening your local online presence and providing customers with useful information about your business."
    ]
  },
  {
    icon: Link,
    title: "Consistent Authority Building",
    desc: [
      "We focus on earning relevant mentions, references, and quality backlinks that can strengthen your website's authority and help improve its visibility in search results."
    ]
  },
  {
    icon: Target,
    title: "Conversion-Focused Website Experience",
    desc: [
      "We optimize your website to support business growth by presenting services clearly, organizing the site for easy navigation, adding effective calls to action, and making contact information easy to find."
    ]
  },
];

export const seoStrategyContent = {
  label: "SEO Strategy",
  heading: "What Makes a Successful Miramar SEO Strategy?",
  intro: [
    "It takes many pieces to your SEO puzzle to ensure a successful strategy that aligns a variety of components towards the common goal: to understand how to make your site more relevant, more useful, more findable, and more accessible to your target audience.",
  ],
  card: Items,
} satisfies IconCardLayout;