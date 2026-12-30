import {
  Eye,
  MapPin,
  FileText,
  Target,
  Settings,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Customized SEO Strategies",
    desc: [
      "We recognize that each business has its own set of objectives, applies distinct services, caters to different customers and faces various degrees of competition. We evaluate your existing web presence and develop an SEO approach tailored to your particular circumstances. This might involve optimization of the technical aspects of your website, enhancement of local visibility, content creation, refinement of individual pages, and the building of site authority."
    ]
  },
  {
    icon: MapPin,
    title: "Focus on Local Search Visibility",
    desc: [
      "As a local to Apopka, location relevance is a factor in a search strategy for business serving customers in the area. Geekonomy improves the onsite foundation and the local signals that will bolster your relevancy for geographies relevant to you while providing natural, useful content to your visitors."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO Expertise",
    desc: [
      "A well-structured, technically correct website ensures a better base for organic search. We diagnose technical problems with crawling, indexing, page experience, mobile usability, architecture and general site health. Then we report on which areas to focus on for the best results."
    ]
  },
  {
    icon: FileText,
    title: "Content That Matches Search Intent",
    desc: [
      "Ranking for keywords is just the start of SEO. Your pages must also satisfy the questions and requirements implied behind those queries. We design and optimize content based on appropriate topics, services and customer needs in order to make your website more attractive to search engines and prospective customers alike."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Performance Tracking",
    desc: [
      "Since SEO is an ongoing process we need to know how we are performing. We measure the following key areas: organic visibility, keywords, website traffic, landing-page activity, conversions."
    ]
  }
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as Your SEO Company in Apopka",
  intro: [
    "Search engine optimization is most effective when it fits into an overall picture of your business, your markets, your customers, your competitors and the overall search arena. Geekonomy applies a personalized approach to search engine optimization instead of generic tick a box solutions. We find opportunities across your entire website and implement a seo strategy that is built around the searches that matter for your business.",
  ],
  card: WhyGeekonomyItems,
  bottom: [
    "Geekonomy integrates all of these factors to form a measured SEO campaign for the business which seeks to improve its organic ranking. We aim to establish a search structure that can hold the business as its progression continues.",
  ],
} satisfies IconCardLayout;
