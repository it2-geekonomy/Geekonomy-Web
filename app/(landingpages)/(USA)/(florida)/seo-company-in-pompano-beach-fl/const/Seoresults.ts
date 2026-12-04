import {
  Search,
  PhoneCall,
  Percent,
  DollarSign,
  TrendingUp,
  Building2,
  FileText,
  UserCheck,
} from "lucide-react";

export const Items = [
  {
    icon: Search,
    title: "Local Keyword Visibility",
    desc: [
      "We track how your website is performing in searches related to your service and location, so we can see what terms are starting to rank well and find areas for further optimization.",
    ]
  },
  {
    icon: TrendingUp,
    title: "Organic Traffic",
    desc: [
      "Growing your relevant organic traffic will therefore bring more chances for you to reach out to your potential clients. We study your traffic pattern and the page which draw your visitors in to observe how your SEO work is fulfilling your website‘s whole visibility."
    ]
  },
  {
    icon: Building2,
    title: "Google Business Profile Interactions",
    desc: [
      "For local-facing businesses, activity on your Google Business Profile can offer valuable insight into local discovery. This could include website visits, calls, and requests for directions, depending on the available data."
    ]
  },
  {
    icon: PhoneCall,
    title: "Phone Calls",
    desc: [
      "Calls Business may comprise an important part of the conversion. Keeping track of call activity will allow you to determine whether increased local visibility is resulting in direct inquiries."
    ]
  },
  {
    icon: FileText,
    title: "Contact-Form Submissions",
    desc: [
      "Forms through your website can be another source of traffic for potential customers. We track what comes through these forms and analyze what pages and search opportunities translate into inquiries."
    ]
  },
  {
    icon: UserCheck,
    title: "Qualified Leads",
    desc: [
      "All website visitors are not equal. We want to know whether SEO is bringing in visitors who are relevant to the offering and more interested in becoming a real business opportunity."
    ]
  },
  {
    icon: Percent,
    title: "Conversion Rate",
    desc: [
      "Conversion rate measures how well your site converts targeted traffic. Analyzing conversions with traffic and search visibility can help fill out the story of SEO results."
    ]
  },
  {
    icon: DollarSign,
    title: "Revenue Opportunities",
    desc: [
      "Where accurate tracking is available, linking leads from SEO to business performance can help highlight the broader business value of organic search, rather than just rankings."
    ]
  },
];

export const seoResultsContent = {
  label: "SEO Results",
  heading: "Local SEO Results You Can Track",
  intro: [
    "There are better ways to measure a successful SEO campaign than keyword rankings. Geekonomy will analyze a number of metrics to tell you how your local search visibility is progressing and whether SEO is presenting your business with valuable opportunities.",
  ],
  card: Items,
} satisfies IconCardLayout;
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
