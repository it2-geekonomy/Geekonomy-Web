import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Search,
  MapPin,
  Phone,
  TrendingUp,
  StickyNote,
  Funnel,
} from "lucide-react";

export const Items = [
  {
    icon: Search,
    title: "Search visibility",
    desc: [
      "How visible your business profile is for valuable searches."
    ]
  },
  {
    icon: TrendingUp,
    title: "Organic traffic",
    desc: [
      "Is the right and relevant traffic coming to your site?"
    ]
  },
  {
    icon: MapPin,
    title: "Local performance",
    desc: [
      "Visibility for all appropriate searches in Frederick and Google Maps."
    ]
  },
  {
    icon: Phone,
    title: "Leads",
    desc: [
      "Calls, submissions of forms and any other type of customer enquiry."
    ]
  },
  {
    icon: Funnel,
    title: "Conversions",
    desc: [
      "How well organic visits turn into prospects or customers."
    ]
  },
  {
    icon: StickyNote,
    title: "Page performance",
    desc: [
      "Which landing pages are providing the most opportunities."
    ]
  }
];

export const measureContent = {
  label: "SEO Measures",
  heading: "Measure SEO by More Than Rankings",
  intro: [
    "Your SEO should not only give you a list of rank positions, but it should grow your business. Geekonomy provides the metrics that show your search strategy is reaching the appropriate audience and building genuine opportunities.",
    "We track organic traffic, keyword ranking, local search, Google Maps, enquiries, conversions and landing-page performance so we can identify what is successful and what needs attention."
  ],
  bottom: [
    "Frequent reporting provides a more detailed snapshot of the SEO effort and directs you toward the optimization stage."
  ],
  subheading: "What We Track",
  card: Items
} satisfies IconCardLayout;
