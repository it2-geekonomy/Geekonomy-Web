import type { ImageContentList } from "@/lib/constants/Landingpagetypes";
export const BulletPoints = [
  {
    point: "Reach customers searching for your services",
  },
  {
    point: "Improve visibility for relevant local keywords",
  },
  {
    point: "Attract more qualified organic traffic",
  },
  {
    point: "Build stronger visibility across Google Search",
  },
  {
    point: "Turn website visits into calls, forms, and inquiries",
  },
];

export const builtContent = {
  label: "Across Andover, Minnesota",
  heading: "SEO That Helps Andover Businesses Reach More Customers",
  intro: [
    "Most searches occur when people are looking for something to buy, to compare businesses to use, or to find service or to do all these things. Your business needs to be visible at this critical moment.",
    "Geekonomy develops SEO tactics that bring your site to the forefront of relevant searches in Andover and its vicinity. Our aim is to increase your organic visibility, draw appropriate visitors and convert search traffic into serious inquiries."
  ],
  bulletIntro: "Our approach can help you:",
  bottom: [
    "We combine search intent, website optimization, content, and local signals to create a strategy aligned with how your customers actually search."
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Andover-h2.webp",
  imageAlt: "Andover Business",
  bullets: BulletPoints.map(({ point }) => point)
} satisfies ImageContentList;
