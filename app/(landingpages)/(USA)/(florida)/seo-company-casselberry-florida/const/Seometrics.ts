import {
  Search,
  BarChart3,
  MapPin,
  PhoneCall,
  Users,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const MetricsItems = [
  {
    icon: Search,
    title: "Keyword Visibility",
    desc: [
      "Monitor how your important pages perform for relevant search terms and how their visibility changes over time.",
    ],
  },
  {
    icon: BarChart3,
    title: "Organic Traffic",
    desc: [
      "Analyze the amount and quality of traffic coming from search engines, including which pages and search queries are bringing visitors to your website.",
    ],
  },
  {
    icon: MapPin,
    title: "Google Business Profile Actions",
    desc: [
      "For local businesses, track meaningful interactions such as website visits, calls, direction requests, and other available profile actions.",
    ],
  },
  {
    icon: PhoneCall,
    title: "Leads",
    desc: [
      "Measure inquiries generated through contact forms, phone calls, quote requests, appointments, and other conversion points.",
    ],
  },
  {
    icon: TrendingUp,
    title: "Conversion Rate",
    desc: [
      "Compare the number of meaningful actions with the amount of relevant website traffic to understand how effectively your pages turn visitors into potential customers.",
    ],
  },
  {
    icon: Users,
    title: "Qualified Traffic",
    desc: [
      "Look beyond total traffic and examine whether visitors arriving through search are actually interested in your services and locations.",
    ],
  },
  {
    icon: DollarSign,
    title: "Revenue Attribution",
    desc: [
      "Where reliable tracking is available, connect SEO-generated leads and conversions with business outcomes to better understand the commercial impact of your organic search strategy.",
    ],
  },
];

export const seoMetricsContent = {
  label: "Seo Performance",
  heading: "Measuring SEO Performance",
  intro: [
    "SEO performance should be evaluated using meaningful data rather than rankings alone. A successful campaign looks at whether your website is attracting relevant visitors, increasing visibility for valuable searches, and generating actions that contribute to your business goals.",
    "Geekonomy uses performance data to understand what is working, identify opportunities for improvement, and continuously refine your SEO strategy.",
  ],
  card: MetricsItems,
} satisfies IconCardLayout;