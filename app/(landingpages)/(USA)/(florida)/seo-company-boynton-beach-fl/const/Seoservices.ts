import {
  Search,
  Target,
  UserCircle,
  StickyNote,
  Building,
  Link,
  Settings,
  FileText,
  BarChart,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Search,
    title: "Local SEO Audit",
    desc: [
      "We analyze your website, local search visibility, technical SEO, current rankings, citations, competitors, and potential areas for improvement. This provides us a comprehensive starting point for developing a targeted SEO campaign."
    ]
  },
  {
    icon: Target,
    title: "Keyword Research and Search Intent",
    desc: [
      "Find the relevant keywords your customers are searching for. We analyze search intent, search location and level of competition to find opportunities to target the right keywords to get visitors."
    ]
  },
  {
    icon: UserCircle,
    title: "Google Business Profile Optimization",
    desc: [
      "Your Google Business Profile is a valuable factor for local visibility. We optimize profile components to match customers' search terms and manage your local business listing data for continuity so even when you‘re not actively managing your business information, more customers will find you."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "Optimizing Key Website Elements including Title Tags, Meta Descriptions, Headings, Content, Internal Links, URLs and Service Pages to make them more relevant to targeted local search queries."
    ]
  },
  {
    icon: Building,
    title: "Local Citations and Directory Optimization",
    desc: [
      "Is your business listed consistently? Having your business information across all relevant directories consistently can help boost your local visibility. We identify citation opportunities and help keep your critical business information consistent."
    ]
  },
  {
    icon: Link,
    title: "Local Link Building",
    desc: [
      "Building relevant, trustworthy links can be a way of boosting your website’s authority. We create opportunities that are designed to enhance the local relevance of your business and its general SEO strategy."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "We identify issues that can impact the crawling, indexing, and ranking of your site, as well as its performance, responsiveness, and usability. Correcting these issues provides a more solid technical base on which your site‘s SEO can be built."
    ]
  },
  {
    icon: FileText,
    title: "Local Content Strategy",
    desc: [
      "We create valuable content around your services, customers and the opportunity for local search. This provides new possibilities for your website to rank for location-based searches while ensuring the site is answering the right questions."
    ]
  },
  {
    icon: BarChart,
    title: "SEO Performance Tracking",
    desc: [
      "We keep track of critical SEO indicators such as keyword visibility, organic traffic to the site, rankings in local markets and conversions. Constant tracking and monitoring helps to know where the things are going good and what needs correction."
    ]
  }
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "Our Local SEO Services in Boynton Beach",
  intro: [
    "Building a successful local SEO campaign is more than plugging a city name into a website. Geekonomy uses: technical optimization, keyword research, native content, business profile optimization, & authority building to build a stronger search presence for Boynton Beach businesses.",
  ],
  card: Items,
} satisfies IconCardLayout;