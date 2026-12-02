import {
  TrendingUp,
  Search,
  MapPin,
  PhoneCall,
  Percent,
  Building2,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: TrendingUp,
    title: "Organic Traffic",
    desc: [
      "Tracking organic traffic allows you to see if more visitors are landing on your site via free listings, and which pages are getting the hits."
    ]
  },
  {
    icon: Search,
    title: "Keyword Visibility",
    desc: [
      "Monitoring such search terms can indicate how your website ranks for significant keywords, including relevant service or location-specific terms."
    ]
  },
  {
    icon: MapPin,
    title: "Local Search Presence",
    desc: [
      "If you operate in a local area, keep an eye on local visibility to find areas to improve your visibility in local and place searches, and local business listings."
    ]
  },
  {
    icon: PhoneCall,
    title: "Leads and Inquiries",
    desc: [
      "Contact from the Web, phone inquiries, consultation requests and the like tie the SEO activities to actual sales leads."
    ]
  },
  {
    icon: Percent,
    title: "Conversion Rates",
    desc: [
      "Traffic by itself isn‘t enough. Conversion information lets you know that visitors are doing something, not just arriving."
    ]
  },
  {
    icon: Building2,
    title: "Google Business Profile Actions",
    desc: [
      "For local businesses, actions taken such as visiting a website, calling, requesting directions, etc. can be a good indicator of how people are using local search to find out information about their business."
    ]
  }
];

export const seoResultsContent = {
  label: "SEO Results",
  heading: "Measure the Results of Your SEO Investment",
  intro: [
    "Any worthwhile SEO campaign will be judged on valuable metrics rather than basic ranking of keywords. Geekonomy monitors a series of metrics to determine the effectiveness of search visibility, engaging traffic and potential lead creation.",
  ],
  card: Items,
  bottom: [
    "By analyzing these metrics jointly, companies can identify which SEO efforts are leading to visibility and making customers more likely to find them, and where further work is required.",
  ],
} satisfies IconCardLayout;