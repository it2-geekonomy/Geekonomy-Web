import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";
export const steps = [
  {
    n: "1",
    title: "SEO Audit",
    desc: [
      "Establish navigational and technical problems, content deficiencies, ranking potential and factors restricting your visibility."
    ]
  },
  {
    n: "2",
    title: "Keyword & Competitor Research",
    desc: [
      "Discover profitable keywords and learn from your top competitors."
    ]
  },
  {
    n: "3",
    title: "Strategy & Roadmap",
    desc: [
      "Rank your SEO tasks according to your goals, the market and opportunities."
    ]
  },
  {
    n: "4",
    title: "Optimization & Content",
    desc: [
      "Enhance current pages, develop appropriate content and enhance topical relevance."
    ]
  },
  {
    n: "5",
    title: "Track & Improve",
    desc: [
      "Watch the rankings, organic traffic, leads and conversions and keep the strategy in a process of constant improvement."
    ]
  }
];

export const processContent = {
  label: "Our Process",
  heading: "A Simple SEO Process Built Around Your Goals",
  intro: [
    "A good SEO campaign begins with knowing your business, your customer base, and your competitors. Whatever the campaign, Geekonomy has a defined process that takes the information gathered through research and turns it into results you can see."
  ],
  bottom: [
    "By doing this our team is able to uniquely focus the SEO campaign on this particular website and is not trying to apply the same methods to all of the businesses that we work with."
  ],
  steps: steps
} satisfies OurProcessContent;
