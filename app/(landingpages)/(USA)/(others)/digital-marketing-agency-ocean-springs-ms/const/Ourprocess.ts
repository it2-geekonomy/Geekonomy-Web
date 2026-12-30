import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";


export const steps = [
  {
    n: "1",
    title: "Discover",
    desc: [
      "Get to know your business, the services you offer, your customers, your competitors, your performance levels before and the areas where you want to expand."
    ]
  },
  {
    n: "2",
    title: "Research",
    desc: [
      "Looking in scope, we study the search demand, the customer’s intent, the competitors, the local visibility, the web site performance and the opportunities in the proper digital channels to guide our marketing agency Ocean Springs strategies."
    ]
  },
  {
    n: "3",
    title: "Build",
    desc: [
      "When working together to build your online presence, we find the optimal blend of SEO, local search, content, paid advertising, social media, website enhancements and conversion tactics to help you meet your objectives."
    ]
  },
  {
    n: "4",
    title: "Launch",
    desc: [
      "The campaigns,optimized pages, content, and other marketing assets are going live with tracking enabled from the outset."
    ]
  },
  {
    n: "5",
    title: "Measure",
    desc: [
      "We keep an eye on the real indicators of success including search engine position, number of visits, number of calls, enquiries, conversions, leads, quality and effectiveness of each campaign."
    ]
  },
  {
    n: "6",
    title: "Optimize",
    desc: [
      "Leveraging performance data We determine what needs improvement, improve campaigns and conversion paths to maximize opportunities and focus on the approaches that drive the greatest results for our clients."
    ]
  },
  {
    n: "7",
    title: "Scale",
    desc: [
      "At that stage once success is evident from established channels and strategies we will look to replicate successful campaigns and look for other growth opportunities."
    ]
  },
];

export const flow = [
  "Discover",
  "Research",
  "Build",
  "Launch",
  "Measure",
  "Optimize",
  "Scale",
];

export const processContent = {
  label: "Our Process",
  heading: "Our Ocean Springs Digital Marketing Process",
  intro: ["A successful campaign must have a defined process, from research at the beginning to optimization throughout. Geekonomy follows an established framework that aligns strategy, execution and measurable results to create the foundation for consistent digital strategy delivery."],
  steps,
  flow,
} satisfies OurProcessContent;
