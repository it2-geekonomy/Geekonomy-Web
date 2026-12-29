import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import { 
  Brain, 
  CircleCheckBig, 
  Rocket, 
  Ruler, 
  Search, 
  UserSearch 
} from "lucide-react";

export const steps = [
  {
    icon: Brain,
    title: "Understand Your Business",
    desc: ["Starting from the products or services you offer, to whom you are offering them (your target audience), where (geographically) you are offering them, what your Internet presence is like now, with what goals (business goals/objectives) and what kind of customers you are seeking to attract, a set of services is built."
    ]
  },
  {
    icon: Search,
    title: "Research Your Market and Competitors",
    desc: ["We analyze how your clients are searching for your services, how the competitors are appearing on Google, Maps, paid media, social and other digital platforms so that you can be seen by the right audience.",
      "This allows you to find opportunities for influencer marketing and data driven strategies instead of copying your competition."
    ]
  },
  {
    icon: UserSearch,
    title: "Identify Customer Search Intent",
    desc: ["We investigate the queries, topics, services and places which your customers find important, so we can provide a marketing approach to suit you.",
      "This allows us to distinguish between searches with high purchase intent which are likely to generate enquiries from the wider searches which are more appropriate to raising awareness and providing information."
    ]
  },
  {
    icon: CircleCheckBig,
    title: "Select the Right Marketing Channels",
    desc: ["We tailor each smart digital marketing strategy according to your objectives and target market, find what mix of SEO, local SEO, Google Ads, social media marketing, content marketing and conversion optimization work best for you.",
      "Not all channels are necessary at once for every business."
    ]
  },
  {
    icon: Rocket,
    title: "Launch and Optimize Campaigns",
    desc: ["After the strategy is set up our digital marketing team will continually monitor performance of your implementation and optimize based on real data.",
      "This could mean optimizing keywords, ads, content, landing pages, targeting or budgets."
    ]
  },
  {
    icon: Ruler,
    title: "Measure What Matters",
    desc: ["We measure business outcomes that make sense including qualified leads, calls, enquiries, conversions, cost per lead, organic visibility and campaign performance so all we put in yields value.",
      "This means we can very easily see what is working and where there are opportunities for investment."
    ]
  },
];

export const goalContent = {
  label: "Business Goal",
  heading: "A Digital Marketing Strategy Built Around Your Business Goals",
  intro: [
    "Digital marketing isn‘t an exact science everyone can follow with a proven formula. It really is a matter of what you sell, who you want to reach, how your customers buy, how competitive your field is and what you are trying to achieve.",
    "Being a digital marketing agency in Madurai, what we do is we first understand your business and then see how your time and dollars are to be spent in various channels."
  ],
  bottomHeading: "We Don't Use the Same Strategy for Every Business",
  bottom: [
    "Very different customer journeys can exist for a local shop, hospital, estate agent, manufacturer and professional services business. Make sure your digital marketing reflects those differences.",
    "The goal is to develop a targeted, result-oriented marketing framework that can ensure sustained success and establishment of a distinct brand. This strategy enables your business to reach out to the appropriate target market and convert your web presence into long-term sustainability by effective digital marketing."
  ],
  card: steps
} satisfies IconCardLayout;
