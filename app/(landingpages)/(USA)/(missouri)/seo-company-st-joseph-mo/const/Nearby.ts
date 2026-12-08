import type { ServingNearbyContent } from "@/lib/constants/Landingpagetypes";

export const areas = [
  "St. Joseph",
  "Country Club",
  "Elwood",
  "Wathena",
  "Savannah",
];

export const nearbyContent = {
  label: "Across Nearby Areas",
  heading: "Areas We Serve Around St. Joseph, MO",
  intro: [
    "All of our local SEO campaigns are designed to take your business to the customers of St. Joseph and all the other cities connected to the communities around them.",
    "We focused on location relevance based on where you actually do business instead of providing a generic solution.",
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Saint-Joseph-area.webp",
  imageAlt: "St. Joseph areas",
  areas,
} satisfies ServingNearbyContent;