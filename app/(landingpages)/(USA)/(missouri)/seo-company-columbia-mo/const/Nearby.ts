import type { ServingNearbyContent } from "@/lib/constants/Landingpagetypes";

export const areas = [
  "Ashland",
  "Hallsville",
  "Centralia",
  "Boonville",
  "Fulton",
  "Jefferson City",
  "Moberly",
];

export const nearbyContent = {
  label: "Across Nearby Areas",
  heading: "Across Columbia and Nearby Areas We Serve",
  intro: [
    "You can offer a localized SEO strategy to be found by customers in and near Columbia. Geekonomy helps businesses to gain search presence not just in Columbia, MO, but in the nearby neighboring areas.",
    "We can target relevant searches across areas such as:",
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Columbia-areas.webp",
  imageAlt: "Columbia areas",
  areas,
  bottom: [
    "Our process is to create true local relevance for each service area, not just write city names in copy. It’s part of how we help clients attract customers throughout Mid-Missouri, while still maintaining larger state-wide focus in the primary Columbia market.",
  ],
} satisfies ServingNearbyContent;