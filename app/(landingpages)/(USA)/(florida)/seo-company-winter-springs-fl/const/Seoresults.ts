import {
  TrendingUp,
  Search,
  MapPin,
  PhoneCall,
  MousePointerClick,
  DollarSign
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const Items = [
  {
    icon: TrendingUp,
    title: "Organic Traffic",
    desc: [
      "Keep track of the number of appropriate visitors your site receives from free (organic) search, and what pages are visited most frequently."
    ]
  },
  {
    icon: Search,
    title: "Keyword Visibility",
    desc: [
      "Monitor key service and place terminology over time for a better idea of how your website‘s online presence is changing over time."
    ]
  },
  {
    icon: MapPin,
    title: "Local Rankings",
    desc: [
      "Monitor visibility, including relevant local searches and Google Maps related results (if applicable to your business)."
    ]
  },
  {
    icon: PhoneCall,
    title: "Qualified Leads",
    desc: [
      "Track phone calls, form submissions, consultation requests, bookings, and other signals of true interest."
    ]
  },
  {
    icon: MousePointerClick,
    title: "Conversion Rate",
    desc: [
      "Examine the conversion of visitors into leads. See how well visitors from different sources convert after they arrive at the website."
    ]
  },
  {
    icon: DollarSign,
    title: "Revenue Opportunities",
    desc: [
      "If possible, tie SEO-generated leads to business value to track the commercial value of your organic search activity."
    ]
  }
];

export const seoResultsContent = {
  label: "SEO Results",
  heading: "Measure SEO by Business Growth",
  intro: [
    "When measuring SEO, focus on the right business and website metrics, not just rankings. If you monitor the correct data, you‘ll know what is bringing visibility, engagement and improvement to the brand.",
  ],
  card: Items,
  bottom: [
    "The aim is to use these metrics for opportunity analysis, campaign refinement, and planning of future SEO activities.",
  ],
} satisfies IconCardLayout;