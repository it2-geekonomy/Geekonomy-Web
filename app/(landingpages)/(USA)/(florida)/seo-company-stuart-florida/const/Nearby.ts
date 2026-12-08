import type { ServingNearbyContent } from "@/lib/constants/Landingpagetypes";

export const areas = [
  "Stuart",
  "Palm City",
  "Jensen Beach",
  "Port St. Lucie",
  "Hobe Sound",
  "Sewall’s Point",
  "Nearby Martin County",

];

export const nearbyContent = {
  label: "Across Nearby Areas",
  heading: "Areas We Serve Around Stuart, Florida",
  intro: [
    "Targeting a specific location can bring the right customers to the business. Many businesses do business in all areas outside and internal to a city so a local SEO plan should include geographic targeting. Geekonomy can develop same location SEO strategies to help expand business reaches for available clients in Stuart and surrounding areas.",
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Stuart-view.webp",
  imageAlt: "Stuart areas",
  areas,
} satisfies ServingNearbyContent;