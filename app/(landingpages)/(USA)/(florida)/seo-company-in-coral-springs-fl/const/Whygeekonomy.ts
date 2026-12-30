import {
  Target,
  Search,
  MapPin,
  ClipboardCheck,
  Funnel,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Strategy Before Execution",
    desc: [
      "We don‘t come in with a checklist of SEO work. We want to analyze your business, your market, your competitors, your customers and search potential so you can focus your efforts where it will count the most."
    ]
  },
  {
    icon: Funnel,
    title: "Focus on Qualified Leads",
    desc: [
      "More traffic isn‘t always better traffic. Our attention is paid to those searches that have the potential to attract people truly interested in your products and services, translating search visibility into calls, enquiries and customers."
    ]
  },
  {
    icon: Search,
    title: "A Customized SEO Approach",
    desc: [
      "No two businesses are the same. Your plan should be based on your website, competition, industry, audience and objectives rather than trying to squeeze your business into a ‘one size fits all’ SEO package."
    ]
  },
  {
    icon: MapPin,
    title: "Local and Organic SEO Working Together",
    desc: [
      "If you have an online business that is looking to target customers in Coral Springs, you want visibility in the local results too in addition to the organic rankings. We combine website SEO, local search optimization, Google Business Profile strategy, content, and authority-building as one package."
    ]
  },
  {
    icon: ClipboardCheck,
    title: "Clear, Meaningful Reporting",
    desc: [
      "We want you to know what is being delivered from your SEO spend. We concentrate on delivering reporting on the key metrics of search visibility, organic traffic, local metrics, enquiries, calls, conversions."
    ]
  }
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as Your Coral Springs SEO Company?",
  intro: [
    "Selecting the right SEO partner is finding a team that comprehends what is driving the search visibility and how it connects with your website, customers and the business.",
  ],
  card: WhyGeekonomyItems,
  bottom: [
    "Working as a Coral Springs SEO firm, we will develop a search plan that will be scalable to accommodate your growth and setting in stone a solid base for sustainable organic development.",
  ],
} satisfies IconCardLayout;
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
