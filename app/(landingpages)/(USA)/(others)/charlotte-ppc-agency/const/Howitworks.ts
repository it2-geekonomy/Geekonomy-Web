import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";
export const steps = [
  {
    n: "1",
    title: "Understand Your Business and Goals",
    desc: ["To have a clear picture of your product/service, customer profile, competitors, regional markets, and the company's objectives helps us to know what the aims of the PPC campaign would be– leads, sales and/or ROI."],
  },
  {
    n: "2",
    title: "Research Keywords and Search Intent",
    desc: ["We discover the precise keywords, keyword groups and terminology your prospects are using to locate your products and services. We consider the intent behind the search, level of competition, location and commercial value to develop highly targeted campaign and ad group themes."],
  },
  {
    n: "3",
    title: "Build and Launch Your PPC Campaigns",
    desc: ["The campaigns utilize high relevance of keywords, audiences, locations, ad messages, budget and conversions. They are effectively targeted towards searchers' intent and send targeted visitors to targeted landing pages."],
  },
  {
    n: "4",
    title: "Track Conversions and Campaign Data",
    desc: ["Conversion tracking is extremely powerful in evaluating effectiveness. The effectiveness of keywords, ad groups, landing pages, and campaigns can be determined through conversion tracking. By tracking conversion rate, cost per lead, click-through rate, or even return on ad spend, effectiveness can be measured."],
  },
  {
    n: "5",
    title: "Optimize for Better Performance",
    desc: ["PPC campaigns are crazy dynamic. We peel through search terms, bidding, budgets, ad performance, audience analysis, and conversion tracking, looking for ways to trim spend without losing value."],
  },
];

export const processContent = {
  label: "HOW IT WORKS",
  heading: "How Our Charlotte PPC Management Works",
  intro: ["PPC management is not just about helping you run your ads and increase your budgets. Geekonomy plans your campaigns according to your business objectives, how your target market is searching, and your conversion data so that we can help you optimize your advertising performance."],
  steps,
} satisfies OurProcessContent;
