import type { ServingNearbyContent } from "@/lib/constants/Landingpagetypes";

export const areas = [
  "Destin",
  "Niceville",
  "Mary Esther",
  "Shalimar",
  "Wright",
  "Valparaiso",
  "Okaloosa Island",
  "Okaloosa County",
];

export const nearbyContent = {
  label: "Across Nearby Areas",
  heading: "Serving Businesses Across Fort Walton Beach and Nearby Areas",
  intro: [
    "Customers don't always search from the exact city where a business is located. They may search by a nearby community, service area, or broader regional term when looking for a provider. That’s why a strong local SEO strategy should reflect the areas your business actually serves.",
    "Geekonomy can help businesses target relevant searches across **Fort Walton Beach and nearby areas**, including:",
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/fort-walton-beach-view.png",
  imageAlt: "fort walton beach areas",
  areas,
  bottom: [
    "We build location targeting around your actual service area rather than creating thin pages simply to include city names. This can include optimizing service-area pages, strengthening local signals, improving internal links, and creating useful location-specific content where there is genuine customer demand.",
    "Whether your customers are searching for a service in Fort Walton Beach or looking for a provider serving the wider Emerald Coast, the goal is to make your business easier to discover in the locations that matter most to your growth.",
  ],
} satisfies ServingNearbyContent;