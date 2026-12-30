import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

import {
  Phone,
  DollarSign,
  Funnel,
  StickyNote,
  Star,
  FileText,
  Banknote,
} from "lucide-react";

export const metrics = [
  {
    icon: Phone,
    title: "Phone Calls",
    desc: "Phone Gather contacts of future paving customers through effective online marketing and email marketing strategies for paving companies.",
  },
  {
    icon: StickyNote,
    title: "Estimate Requests",
    desc: "It is important to monitor the estimate for professional paving projects. requests Submitted via your website, inquiries can be enhanced through proven marketing strategies and efforts from a marketing expert.",
  },
  {
    icon: FileText,
    title: "Form Leads",
    desc: "Form completion from high intent leads are visitors who are genuinely interested by completing a form on your website. They are actively seeking a paving company and a lead to become a customer.",
  },
  {
    icon: Banknote,
    title: "Cost Per Lead",
    desc: "The cost per lead For different channels in marketing for paving contractors, consider integrating email marketing to enhance engagement and reach potential clients looking for paving services.",
  },
  {
    icon: Star,
    title: "Qualified Leads",
    desc: "Requires one or more filters to produce qualified leads that serve your target services and locations, such as category characteristics, location, daily searches per search engine, and effective PPC advertising strategies.",
  },
  {
    icon: Funnel,
    title: "Conversion Rate",
    desc: "Conversion rates can be improved through effective internet marketing strategies implemented by a professional paving marketing team.",
  },
  {
    icon: DollarSign,
    title: "Revenue Attribution",
    desc: "Revenue attribution To understand the contribution of specific marketing efforts to bringing in new business, we analyze leads for paving generated through various channels.",
  },
];


export const tags = [
  "Phone calls",
  "Estimate requests",
  "Form submissions",
  "Cost per lead",
  "Qualified leads",
  "Conversion rates",
  "Revenue attribution",
];

export const metricsContent = {
  label: "Track What Matters",
  heading: "Track the Leads That Matter",
  intro: [
    "Of course, traffic and rankings are important in the paving industry, but they aren‘t the whole story. Traffic on your paving marketing should be given no weight unless it produces data and business opportunities.",
    "We track the metrics that connect marketing activity to your sales pipeline, including:",
  ],
  card: metrics,
  cta: {
    title: "Not sure where to start?",
    description: [
      "Every paving company is different. We’ll create a custom digital marketing strategy based on your goals, service area, target customers, and the channels most likely to generate qualified paving leads.",
      "From SEO and local search to PPC and lead generation, we’ll focus on what helps turn more searches into quote requests, paving projects, and new customers.",
    ],
    buttonText: "Get a Free Plan",
  },
  tagPanel: { heading: "Metrics We Track", tags },
  bottom: ["This gives you a much clearer picture of what is working and where best to use your marketing budget in order to have the biggest effect."],
} satisfies IconCardLayout;
