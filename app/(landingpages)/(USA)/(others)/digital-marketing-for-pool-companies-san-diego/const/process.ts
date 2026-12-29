import type { OurProcessContent } from "@/lib/constants/Landingpagetypes";

export const steps = [
  {
    n: "1",
    title: "Attract Local Customers",
    desc: ["We will first determine which services, locations, and search terms are the most valuable opportunities for your business. Local SEO, content marketing, Google Maps optimization, and paid search all work to position your business in front of consumers actively looking for pool services."],
  },
  {
    n: "2",
    title: "Capture High-Intent Traffic",
    desc: ["Once they find you, your website should compel them to take the next step. We create and optimize dedicated service pages and landing pages personalized to your customers. Using copy, testimonials, sample project photos, and compelling calls to action, we get results."],
  },
  {
    n: "3",
    title: "Build Trust Before the First Call",
    desc: ["Since a pool project can cost a fortune, clients want to make sure they are choosing the right pool company. Ratings and reviews, references, portfolio, credentials, services, FAQ pages, and helpful content pages all work in the direction of easing the minds of potential clients."],
  },
  {
    n: "4",
    title: "Convert Visitors Into Leads",
    desc: ["We are improving your website so that all of the visitors’ entry points allow you to be easily accessible and approachable. This could include designing quote request or consultation request forms, Click-to-call buttons, booking buttons, or calls to action, etc."],
  },
  {
    n: "5",
    title: "Nurture Potential Customers",
    desc: ["While not every prospect will be prepared to select a pool company when they visit your website, it is important to keep your company top of mind through retargeting and follow-up campaigns. Email marketing, good content, and additional visits can help you stay in front of your prospects as they begin comparing features and shopping for companies, or they get serious about planning their project."],
  },
  {
    n: "6",
    title: "Measure What Produces Results",
    desc: ["We know that marketing decisions are grounded in business results, not vanity metrics. We track leads, calls, forms submitted, conversions, cost per lead, search visibility, and other metrics to find out what works and where we can identify opportunity."],
  },
  {
    n: "7",
    title: "Scale What Works",
    desc: ["When we know which services, keywords, locations, and campaigns are providing us the best potential, we can focus our budget on what provides the best potential. This allows us to develop a scalable marketing system on top of it to get continuous growth."],
  },
];

export const flow = [
  "Local Visibility",
  "Qualified Traffic",
  "Engagement",
  "Leads",
  "Appointments",
  "Customers",
  "Revenue",
];

export const processContent = {
  label: "OUR APPROACH",
  heading: "Our Pool Marketing Strategy for San Diego Companies",
  intro: [
    "Effective pool marketing isn’t about just one channel. The best campaigns integrate search visibility, advertising, content, website conversion, and follow-up into one measurable customer journey.",
    "Geekonomy has created a marketing funnel aiming to flow potential customers from initial search to final inquiry to paying customers."
  ],
  bottom: [
    "That’s the structure for a performance-driven marketing plan for San Diego pool companies."
  ],
  flowHeading: "The Goal: More Than Traffic",
  flowIntro: "A successful pool marketing campaign should create a measurable path from visibility to revenue:",
  steps: steps,
  flow: flow
} satisfies OurProcessContent;
