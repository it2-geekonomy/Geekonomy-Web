import type { FAQContent } from "@/lib/constants/Landingpagetypes";
export const faqs = [
  {
    q: "How much does PPC management cost in Charlotte?",
    a: "The fee will depend upon how large the campaign you want managed is, your advertising budget, the level of competition, and your level of targeting, as well as the level of ongoing optimization that will be necessary. Usually, your advertising spend is separate from your PPC management fee.",
  },
  {
    q: "How much should a Charlotte business spend on Google Ads?",
    a: "No, there is no one-size-fits-all Google Ads budget. Your starting budget should be determined based on the type of industry or product, average customer value, level of competition, conversion rate, and number of qualified leads or sales you hope to obtain.",
  },
  {
    q: "How long does PPC take to generate results?",
    a: "PPC will immediately begin driving traffic and conversions as campaigns go live; however, optimization is a slow process. Running campaigns will show what is converting and what is not, and this determines how to alter the campaign.",
  },
  {
    q: "Is Google Ads better than SEO for a Charlotte business?",
    a: "PPC (Google Ads) and SEO are different kinds of channels. PPC can give you immediate visibility to relevant search terms; PPC can give you long-term organic visibility. (Businesses tend to implement both as a general search marketing plan.",
  },
  {
    q: "What does a PPC agency do?",
    a: "An agency specializing in PPC will handle all paid advertising strategy, keyword and ad copy creation, campaign set-up, audience and location selection and optimization, conversion tracking, bids and budget management, and reporting.",
  },
  {
    q: "Can PPC target specific Charlotte neighborhoods?",
    a: "Yes. Geographical targeting of ad campaigns can be done for any location or service area. Location strategy could be based on customers’ location or yours.",
  },
  {
    q: "How do you measure PPC campaign performance?",
    a: "One or more of the following: conversions, qualified leads, cost per lead, conversion rate, click-through rate, conversion value, and return on ad spend can be used to measure PPC performance. Interpretation based on your business objectives is where the real value lies.",
  },
  {
    q: "Can you manage an existing Google Ads account?",
    a: "Yes. An account already in place can be audited to check for improvements that are available in terms of campaign structure, keywords, search terms, ads, targeting, conversion tracking, budget and performance before beginning work on an optimization schedule.",
  },
];

export const faqContent = {
  label: "ANSWERS",
  heading: "Frequently Asked Questions About Charlotte PPC",
  faqs: faqs.map(({ q, a }) => ({ q, a: [a] })),
} satisfies FAQContent;
