import { MapPin, Search, Megaphone, LayoutTemplate, FileText, Share2, Award, BarChart3 } from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const services = [
  {
    num: "01",
    icon: MapPin,
    title: "Local SEO for Pool Companies",
    desc: "Put your pool business on the map and in front of customers searching for local businesses. We optimize for local search by revamping your Google Business Profile, optimizing for local search terms, service-area optimization, citations, reviews, and locally relevant content.",
  },
  {
    num: "02",
    icon: Search,
    title: "SEO for Pool Services",
    desc: "Create organic visibility for the services your customers are searching for. We create customized SEO programs for pool cleaning, pool maintenance and repair, remodeling, resurfacing, construction, equipment installation, and specialty services.",
  },
  {
    num: "03",
    icon: Megaphone,
    title: "Google Ads for Pool Companies",
    desc: "You can reach potential clients when they are actively looking to hire. We set up and optimize Google Ads campaigns targeting high-intent keywords, appropriate locations, dedicated landing pages for conversion, call tracking, and continuously monitor campaign results.",
  },
  {
    num: "04",
    icon: LayoutTemplate,
    title: "Website Design & Conversion Optimization",
    desc: "Your site should not just appear professional. We will help your website generate leads. We optimize service pages, landing pages, forms, calls to action, mobile experience, page speeds, and trust signals to make it easy for potential customers to contact your business.",
  },
  {
    num: "05",
    icon: FileText,
    title: "Content Marketing for Pool Businesses",
    desc: "Develop informative content that provides solutions to your customers’ queries and increases your search visibility. Our content program can focus on pool maintenance, repairs, remodeling, installation, equipment, costs, seasonal maintenance, and more all topics pool owners in San Diego are searching for.",
  },
  {
    num: "06",
    icon: Share2,
    title: "Social Media Marketing",
    desc: "Promote your skills and projects through social media to increase awareness and build credibility. We can create plans for project overhauls, before/after photos, client stories, education, seasonal campaigns, and localized marketing.",
  },
  {
    num: "07",
    icon: Award,
    title: "Reputation Management",
    desc: "Reviews can be a big factor in the decision of a homeowner choosing one pool company over another. Our reputation strategies assist companies in generating more reviews, building and defending their positive online image, tracking reviews, and increasing customer trust.",
  },
  {
    num: "08",
    icon: BarChart3,
    title: "Lead Tracking & Marketing Analytics",
    desc: "Understand what is working. Count the key actions that lead to business, including phone calls, quote requests, form submissions, organic traffic, paid leads, conversion rate, and cost per lead.",
  },
];

export const servicesContent = {
  label: "WHAT WE DO",
  heading: "Pool Marketing Services for San Diego Businesses",
  intro: [
    "Each pool business has a different mix of services offered, target markets served, and growth objectives. Customized marketing approaches like Geekonomy allow us to create the most targeted set of channels for your pool business, from local search package results to pay-per-lead generation campaigns to conversion."
  ],
  cta: {
    "title": "Not sure where to start?",
    "description": "We will build a custom strategy around the channels most relevant to your pool business.",
    "buttonText": "Get a Free Plan"
  },
  card: services
} satisfies IconCardLayout;
