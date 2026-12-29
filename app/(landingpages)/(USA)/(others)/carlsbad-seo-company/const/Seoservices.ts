import type { ServingNearbyContent } from "@/lib/constants/Landingpagetypes";

export const areas = [
  "Carlsbad Village",
  "Olde Carlsbad",
  "La Costa",
  "Aviara",
  "Bressi Ranch",
  "Calavera Hills",
  "Rancho Carrillo",
  "South Carlsbad",
  "North Carlsbad",
];

export const areasContent: ServingNearbyContent = {
  label: "Across Carlsbad, California",
  heading: "SEO Services Across Carlsbad, California",
  intro: [
    "Geekonomy helps businesses in Carlsbad, CA boost their Google Organic Visibility, local search rankings, and qualified Lead Generation.",
    "**Areas We Serve in Carlsbad**",
    "Our Carlsbad SEO services support businesses across:",
  ],
  areas,
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/mapC.png",
  imageAlt: "Map of carlsbad service areas",
  detailCards: [
    {
      title: "Built Around Search Intent",
      desc: "We match your pages to informational, commercial, and transactional intent so the visitors your website brings through are more likely to become your customers.",
    },
    {
      title: "Local Signals That Matter",
      desc: "Increase your signals to the local search on your website and business pages for relevant searches in Carlsbad and surrounding areas.",
    },
  ],
};
