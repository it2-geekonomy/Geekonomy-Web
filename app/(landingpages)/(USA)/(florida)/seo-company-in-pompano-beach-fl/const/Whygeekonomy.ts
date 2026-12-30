import {
  Eye,
  MapPin,
  FileText,
  Funnel,
  Target,
  TrendingUp,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: FileText,
    title: "Customized SEO Strategies",
    desc: [
      "Every business is unique so we don‘t take a cookie cutter approach. Our strategies are built completely around your business, your customers, your services and your website along with your local marketplace so the work we do matches up with your actual growth plans."
    ]
  },
  {
    icon: MapPin,
    title: "Local Search Expertise",
    desc: [
      "Local visibility involves geography, service based searches, Google Business Profile optimization, website content, and all other factors for local search. And we have a strategy to combine them all."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Reporting",
    desc: [
      "You need to be able to grasp what your SEO campaign is achieving. We monitor key performance indicators and deliver straightforward insights on how you‘re doing, where there are potential gains, and what could be improved further."
    ]
  },
  {
    icon: Funnel,
    title: "Conversion-Focused Optimization",
    desc: [
      "Driving the right type of traffic isn‘t our final aim. We optimize key pages and user paths to make it as easy as possible for visitors to call, send an inquiry, ask for a quote, book a job or carry out any other key activity."
    ]
  },
  {
    icon: TrendingUp,
    title: "Ongoing SEO Improvements",
    desc: [
      "Search behavior, competitors, websites and business needs evolve so we monitor performance and look for new ways to improve,never a one-and-done project."
    ]
  },
  {
    icon: Target,
    title: "Strategies Built Around Your Business Goals",
    desc: [
      "No matter what your goal is to increase local presence, attract better visitors to your website, generate more phone calls or boost new leads we tie SEO activities to concrete goals."
    ]
  },
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as Your Pompano SEO Company?",
  intro: [
    "Selecting an SEO partner is not just about optimizing keywords. For instance, your SEO strategy should align with your business objectives, target audience, suite of services, and competitors. At Geekonomy, we tailor our local SEO services to help you improve in achievable ways that boost your traffic to turn into more leads.",
  ],
  card: WhyGeekonomyItems,
} satisfies IconCardLayout;
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
