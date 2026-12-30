import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";


import { 
  Rocket,
  Search,
  Map,
  Phone,
  FileText,
  Percent,
  Target,
  DollarSign,
  Users,
} from "lucide-react";

export const Items = [
  {
    icon: Rocket,
    title: "Organic traffic",
    desc: [
      "How many relevant visitors reach your website through search."
    ]
  },
  {
    icon: Search,
    title: "Local search visibility",
    desc: [
      "How your business appears for relevant Ocean Springs searches."
    ]
  },
  {
    icon: Map,
    title: "Google Maps visibility",
    desc: [
      "How often your business is discovered through local search."
    ]
  },
  {
    icon: Phone,
    title: "Phone calls",
    desc: [
      "Calls generated from search, ads, and your website."
    ]
  },
  {
    icon: FileText,
    title: "Form submissions",
    desc: [
      "Enquiries, quote requests, and other lead actions."
    ]
  },
  {
    icon: Percent,
    title: "Conversion rate",
    desc: [
      "How effectively your website turns visitors into leads."
    ]
  },
  {
    icon: Target,
    title: "Qualified leads",
    desc: [
      "Whether generated enquiries match your ideal customer."
    ]
  },
  {
    icon: DollarSign,
    title: "Cost per lead",
    desc: [
      "How efficiently paid campaigns are producing opportunities."
    ]
  },
  {
    icon: Users,
    title: "Customer acquisition",
    desc: [
      "How marketing contributes to acquiring new customers."
    ]
  },
];

export const businessGrowthContent = {
  label: "Business Growth",
  heading: "Measure Marketing by Leads and Business Growth",
  intro: [
    "The effectiveness of digital marketing is not determined by the number of impressions, followers, or clicks your campaign receives, but by how it benefits your business.",
    "We set out to link marketing activity to measurable results so you will know who’s getting the results of your marketing investment and where activities are falling short.",
    "**Track the Metrics That Matter**",
    "Depending on your goals, we can monitor:",
  ],
  card: Items,
  bottomHeading: "Connect Marketing Activity With Business Outcomes",
  bottom: [
    "Just because rankings go up and/or amount of traffic goes up does not mean the campaign is successful. In the larger scheme of things, we examine the full journey from visibility to traffic, to lead, to qualified opportunities and to win customers.",
    "This allows you to more successfully identify where additional investment in the strategies is required and where modifications made to these strategies would earn an increased return from your marketing spend.",
  ],
} satisfies IconCardLayout;
