import type { ImageCardContent } from "@/lib/constants/Landingpagetypes";

export const types = [
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/From-Visibility-to-Revenue.png",
    title: "From Visibility to Revenue",
    desc: ["A powerful digital marketing strategy guides the customer through each step from the moment they search to buy, to buying the product, this may be achieved by spreading awareness, understanding your ideal customers and converting online visitors into paying customers.",
      "It begins with enhancing visibility in search engines, on social networks and other relevant digital media. As soon as visitors find your project, helpful content, relevant message and functionality foster trust and enhance user experience.",
      "Getting the business is a key aspect of efficient digital marketing, converting that interest into quantifiable results. Effectively designed landing pages, strong calls to action, lead generation campaigns, email marketing, and conversion measurement all contribute.",
      "By tying visibility, engagement, leads and conversions companies can create a more predictable growth trajectory. Instead of producing traffic, the missions should be to attract the right type of prospects and to convert leads into real revenue."
    ]
  },
  {
    image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Strategy-Before-Execution.png",
    title: "Strategy Before Execution",
    desc: ["Every business is different, with unique customers, competitors, margins, sales cycles, and growth goals. So the right digital marketing mix for a Jaipur real estate enterprise might be quite different from the approach taken by an e-commerce brand, healthcare entity, B2B organization, or local service business.",
      "Geekonomy develops the strategy based on those differences. We identify what your target market searches for, where there is a demand, how your competitors meet the demand, and what optimizations should be made to encourage visitors to convert.",
      "What this creates is a connected digital growth mechanism where each marketing activity is helping us achieve a bigger business goal rather than a monthly to-do list of SEO tasks, AdWords campaigns, or Social media posts."
    ]
  },
];

 
export const flow = [
  "Visibility",
  "Engagement",
  "Qualified Traffic",
  "Conversion",
  "Leads",
  "Sales",
  "Growth",
];

export const goalContent = {
  label: "Business Goal",
  heading: "Digital Marketing Built Around Your Business Goals",
  intro: [
    "Digital marketing performs most effectively when each channel plays a defined part in achieving your business’s tangible goal, particularly when working with a top digital marketing agency in Jaipur. Rather than using SEO, paid advertising, social media, content, and conversion optimization as distinct initiatives, Geekonomy integrates them into a strategy built around how your customers find, consider, and purchase from you.",
    "The beginning: We seek to comprehend your business model, your target audience, market and competitors, current digital presence, as well as the growth objectives. Then, we determine the opportunities and channels most capable of delivering sensible results, whether it is more qualified website visitors, inquiries, higher conversion rates, or more revenue."
  ],
  columns: 2,
  items: types,
  flow: flow
} satisfies ImageCardContent;
