import {
  Target,
  Phone,
  Map,
  ALargeSmall,
  Rocket,
  DollarSign,
  Funnel,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: Rocket,
    title: "Organic Traffic",
    desc: [
      "Monitor the growth in quality visitors arriving at your site from non paid search."
    ]
  },
  {
    icon: ALargeSmall,
    title: "Keyword Visibility",
    desc: [
      "Find what you do and where you do it keywords are ranking for in search results."
    ]
  },
  {
    icon: Map,
    title: "Google Maps Visibility",
    desc: [
      "Check where you rank based on location and relevance to your goal market for St. Joseph. Find out how often you are being found through local search and Google Maps."
    ]
  },
  {
    icon: Phone,
    title: "Calls & Enquiries",
    desc: [
      "Determine if the increase in search visibility has led to more enquiries by telephone, email and coming into the business."
    ]
  },
  {
    icon: Target,
    title: "Qualified Leads",
    desc: [
      "Target the leads that would be suitable for your services and truly interested in developing business with you."
    ]
  },
  {
    icon: Funnel,
    title: "Conversion Rate",
    desc: [
      "Discover to what extent your website is converting organic visitors into other types of enquiry, booking an appointment, requesting a quote or completing some other target action."
    ]
  },
  {
    icon: DollarSign,
    title: "SEO ROI",
    desc: [
      "Link your SEO results to business results to know if your campaign really is paying off."
    ]
  },
];

export const measureContent = {
  label: "Measure",
  heading: "Measure What Your SEO Investment Produces",
  intro: [
    "Data, Customers, and ROI. SEO should facilitate quantifiable business development, not just higher search rankings. We monitor the data that demonstrates your site‘s search performance and illustrates how this visibility leads to genuine opportunities for your business in St. Joseph.",
  ],
  card: Items,
} satisfies IconCardLayout;