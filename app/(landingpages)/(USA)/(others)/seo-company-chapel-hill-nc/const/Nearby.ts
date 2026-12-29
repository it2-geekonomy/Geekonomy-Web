import type { ServingNearbyContent } from "@/lib/constants/Landingpagetypes";
export const areas = [
  "Cross",
  "Eadytown",
  "Moncks Corner",
  "St. Stephen",
  "Bonneau",
  "Pineville",
];

export const nearbyContent = {
  label: "Across Nearby Areas",
  heading: "Areas We Serve Near Chapel Hill",
  intro: [
    "Many of the businesses in Chapel Hill use to attract customers from even further away.",
    "Geekonomy can help extend your local search presence into surrounding towns and cities, without straining your SEO efforts on places and people that are less relevant."
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Chapel-Hill-areas.webp",
  imageAlt: "Chapel Hill areas",
  bottom: [
    "If your business is targeting several towns and communities in and around Chapel Hill, North Carolina , we can implement a local targeted SEO approach that will allow you to establish your presence in your entire service area without creating duplicate or thin location pages."
  ],
  areas: areas
} satisfies ServingNearbyContent;
