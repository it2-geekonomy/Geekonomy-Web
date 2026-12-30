import {
  FileText,
  MapPin,
  Compass,
  Target,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Target,
    title: "Location-Based Keyword Targeting",
    desc: [
      "We look into the search phrases that tie your service to Boynton Beach and nearby locations. Focusing on the suitable mix of local and service terms allows your site to attract the most engaged local search traffic."
    ]
  },
  {
    icon: FileText,
    title: "Optimized Service Pages",
    desc: [
      "Every major service warrants a separate, valuable page that speaks directly to what you do and who you do it for. We maximize the value of each service page for target search intent, using a natural, best-in-class tone that is both educational and persuasive."
    ]
  },
  {
    icon: MapPin,
    title: "Neighborhood and Local Content",
    desc: [
      "Local content enables customers to see relevance to the local community. We develop effective location specific content that answer queries, local needs & other topics related to your services with optimum keyword saturation."
    ]
  },
  {
    icon: Compass,
    title: "Google Maps Visibility",
    desc: [
      "Google maps (name change of Google business profile) may be a valuable means of local discovery if your business has a physical location or defined service area. Our services include optimization of your Google business profile and other local SEO strategies to bolster your local visibility."
    ]
  }
];

export const seoStrategyContent = {
  label: "SEO Strategy",
  heading: "SEO Strategies Built Around Your Boynton Beach Market",
  intro: [
    "Each local market is different; different customers, different competitors and different searches. An SEO campaign should therefore be based around the fact you already have services which you offer and therefore you need to optimize for.",
  ],
  card: Items,
  cta: {
    title: "Not sure where to start?",
    description:
      "We help Boynton Beach businesses improve search visibility, attract the right customers, and grow with a tailored SEO strategy.",
    buttonText: "Get a Free Plan",
  },
} satisfies IconCardLayout;