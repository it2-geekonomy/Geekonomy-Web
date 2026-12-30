import type { ImageContentList } from "@/lib/constants/Landingpagetypes";
export const BulletPoints = [
  {
    point: "Targeted searches on Carmel used to relate your services with customers in the local market.",
  },
  {
    point: "Service + location searches; for a particular service in Carmel Indiana.",
  },
  {
    point: "Google Maps, local results are based on proximity, relevance, reviews and business data.",
  },
  {
    point: "Mobile searches nowadays are a behavior of the consumers, looking for fast answers, directions, calling or booking a foot.",
  },
  {
    point: "Commercial searches from consumers actively shopping for a provider using search engines to compare providers, requesting quotes or finding a company to hire.",
  },
];

export const builtContent = {
  label: "Across Carmel, Indiana",
  heading: "SEO Built Around How Carmel Indiana Customers Search",
  intro: [
    "The way the people of Carmel use Google varies greatly. One customer searching for an emergency service may search from their phone and contact a nearby service immediately while a customer researching a professional service may search through numerous businesses before deciding who to call. Your SEO strategy should cater to both of these potential buying scenarios.",
    "The best Carmel SEO company focuses not just on keywords but on what people are actually attempting to do. This involves finding high intent services searches, location based searches, “near me” searches, informational searches, and searches leading to a purchase or an inquiry."
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/carmelindiana-h2.png",
  imageAlt: "Carmel Indiana Business",
  bulletIntro: "Our strategy can focus on opportunities such as:",
  bottom: [
    "With this Carmel SEO agency, Geekonomy leverages these trends to understand what pages to optimize, what topics to cover, and where local relevance will help you find more opportunities. This isn‘t about ranking for all terms, it's about establishing visibility around consumer searches relevant to your business."
  ],
  bullets: BulletPoints.map(({ point }) => point)
} satisfies ImageContentList;
