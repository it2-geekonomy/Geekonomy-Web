import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "Identify Search Demand",
    desc: ["We investigate the services and keywords your target clients are actively searching for, along with the locations, industries, and problems they face. This allows us to find opportunities of real commercial benefit rather than those simply high in volume."],
  },
  {
    n: "2",
    title: "Attract the Right Prospects",
    desc: ["We drive qualified leads to your website using SEO, paid search, content, and other relevant channels. Your campaigns are optimized to your target services and customer groups so that your traffic is more relevant to your business."],
  },
  {
    n: "3",
    title: "Create Conversion-Focused Landing Pages",
    desc: ["If you already have traffic directed to your website, potential customers should be able to instantly determine what you do, differentiate your services, and understand why they should do business with you, using comprehensive marketing strategies. We organize landing pages to include the following: customer intention, succinct positioning, appropriate messaging, trustworthy signals, and frequent calls to action."],
  },
  {
    n: "4",
    title: "Capture Valuable Leads",
    desc: ["Make it simple for potential future customers to move forward. If they want a quote, a consultation,  a phone call, or are interested in more information, your website should let the user convert easily in order to be a successful email marketing campaign targeting complementary businesses."],
  },
    {
    n: "5",
    title: "Measure What Matters",
    desc: ["We track the relevant metrics that connect marketing to the business: qualified leads, lead conversions, campaign cost per lead, organic growth, and overall performance."],
  },
    {
    n: "6",
    title: "Continuously Optimize",
    desc: ["Digital marketing is never-ending. We use performance data to see what is working, optimise underperforming campaigns and pages, and constantly improve your strategy to produce better prospects in the industrial marketing landscape."],
  },
];

 
export const flow = [
  "Search Demand",
  "Directing traffic to the webpage",
  "Optimized webpage to capture leads",
  "Lead capture",
  "Performance measurement",
  "Performance optimization",
];

export const leadContent = {
  label: "Lead Generation",
  heading: "How We Generate More Qualified Logistics Leads",
  intro: ["Initiate a call to understand what your prospects are searching for and why, to better align with their buyer personas. Geekonomy creates comprehensive marketing campaigns for your logistics business, building all the paths from search demand to conversion into business while focusing on market trends and digital marketing solutions."],
  steps,
  flow,
} satisfies OurProcessContent;
