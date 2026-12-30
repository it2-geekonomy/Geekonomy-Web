import type { ServingNearbyContent } from "@/lib/constants/Landingpagetypes";

export const areas = [
  "San Diego",
  "La Jolla",
  "Del Mar",
  "Encinitas",
  "Carlsbad",
  "Chula Vista",
  "Coronado",
  "Poway",
  "Escondido",
  "Santee",
  "El Cajon",
  "San Marcos",
  "Rancho Santa Fe",
  "Solana Beach",
  "Vista",
];

export const nearbyContent = {
  label: "ACROSS SAN DIEGO COUNTY",
  heading: "Pool Marketing Services Across San Diego County",
  intro: [
    "Pool companies operate in many communities throughout San Diego, and each market may have varying levels of demand, competition, and customer expectations. Geekonomy creates location-specific marketing strategies so their pool clients can target customers in the locations they operate.",
    "Our San Diego pool marketing strategies can support businesses serving areas such as:"
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/map.png",
  imageAlt: "Map of San Diego County service areas",
  detailCards: [
    {
      "title": "Build Visibility Where Your Customers Search",
      "desc": "Instead of equalizing every place, we concentrate on the package of services, customer intent, competition, and Search Opportunities that run through each particular landscape. This may be Location-focused service content, local SEO, Google Business Profile optimization, paid search targeting, and local landing pages."
    },
    {
      "title": "Expand Into New Service Areas",
      "desc": "If you intend to branch your pool business into other communities in San Diego, all your marketing programs should support that plan from day one. Identify local search opportunities, analyze competitors, create targeted content, and devise marketing campaigns to get your business in front of new customer segments when expanding into new service areas."
    }
  ],
  bottom: [
    "If your pool company is within any part of San Diego County, the objective remains consistent: ensure your services are presented to the right local customers and convert search demand into qualified leads."
  ],
  areas: areas
} satisfies ServingNearbyContent;
