import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "Research",
    desc: ["We then spend time familiarising ourselves with your business and related services, competitors, the areas you target, how visible you are, and how your customers search for you.",
      "This allows us to pinpoint which products, services, locations, and keywords present the most significant opportunities for improving your targeted lead generation."
    ]
  },
  {
    n: "2",
    title: "Attract",
    desc: ["Utilizing SEO, local search, Google Ads, content, and other appropriate outlets, we put your business where people who are actively searching for a window or door company are looking.",
      "Our job is to increase visibility where the potential customers are."
    ]
  },
  {
    n: "3",
    title: "Convert",
    desc: ["When prospects get to your site, we work to convert interest into action through effective online marketing techniques.",
      "We optimize service pages, landing pages, calls to action, forms, contact options and user experience so it is easier for homeowners to pick up the phone and call, get an estimate or put in an inquiry."
    ]
  },
    {
    n: "4",
    title: "Optimize",
    desc: ["Digital marketing should not stay still; it must evolve with the latest trends in internet marketing.",
      "We are tracking position, traffic, leads, conversion ratios, performance of the campaign, and quality of the leads to identify change opportunities in our internet marketing efforts.",
      "We are constantly optimizing the strategy for what is generating real business results."
    ]
  },
];


export const flow = [
  "Research",
  "Attract",
  "Convert",
  "Qualified Leads",
];

export const processContent = {
  label: "How It Works",
  heading: "How We Generate More Window & Door Leads",
  intro: [
    "We have integrated search visibility, pay-to-play campaigns, local promotion and conversion optimization into a simple process to begin turning online demand into ROI."
  ],
  steps: steps,
  flow: flow
} satisfies OurProcessContent;
