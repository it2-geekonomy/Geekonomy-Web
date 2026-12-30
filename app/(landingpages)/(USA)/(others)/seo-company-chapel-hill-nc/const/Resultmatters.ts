import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Phone,
  Search,
  CircleUser,
  Rocket,
  MapPin,
  TrendingUp,
} from "lucide-react";

export const Items = [
  {
    icon: Rocket,
    title: "More Relevant Organic Traffic",
    desc: [
      "Target searches that are highly related to your product and services, bringing visitors who are more inclined to interact."
    ]
  },
  {
    icon: MapPin,
    title: "Better Local Visibility",
    desc: [
      "Enhance your visibility in the local organic listings, Google Maps and when customers are searching for businesses in your area."
    ]
  },
  {
    icon: CircleUser,
    title: "More Google Business Profile Interactions",
    desc: [
      "A more visible local listing offers you more opportunities for potential customers to phone, visit your site, request directions or learn more about your services."
    ]
  },
  {
    icon: Phone,
    title: "More Calls and Inquiries",
    desc: [
      "Search Engine Optimization (SEO) can introduce new customers that are searching for your type of business."
    ]
  },
  {
    icon: Search,
    title: "More Qualified Leads",
    desc: [
      "We are about the right kind of website traffic. Attracting the correct visitors by using appropriate keywords and creating relevant content and targeted pages ensures our online presence actually makes a difference."
    ]
  },
  {
    icon: TrendingUp,
    title: "Stronger Long-Term Search Visibility",
    desc: [
      "SEO is a long-term investment. By constantly improving your website, content, architecture, local listing and authority, Geekonomy will help grow your search presence over time to safe sustainable growth."
    ]
  },
];

export const resultsContent = {
  label: "SEO Results",
  heading: "SEO Results That Matter to Your Chapel Hill Business",
  intro: [
    "Your SEO should accomplish much more than simply placing you higher up on the search engine results page. Well thought out SEO should enable your business to be more easily discovered, target the right groups of people, and open more channels for inquiries and sales."
  ],
  card: Items
} satisfies IconCardLayout;
