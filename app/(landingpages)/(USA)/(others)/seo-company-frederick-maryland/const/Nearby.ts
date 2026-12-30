import type { ServingNearbyContent } from "@/lib/constants/Landingpagetypes";
export const areas = [
  "Frederick",
  "Urbana",
  "Walkersville",
  "New Market",
  "Middletown",
  "Brunswick",
  "Thurmont",
  "Frederick County",
];

export const nearbyContent = {
  label: "Across Frederick, Maryland",
  heading: "Serving Frederick and Nearby Maryland Areas",
  intro: [
    "Geekonomy enables businesses to optimize their search visibility throughout communities in Frederick and other Maryland areas. Our locally optimized SEO services can be customized to fit locations that your business serves, rather than just one city or community.",
    "Our service area can include:"
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/Frederick-Maryland-area.webp",
  imageAlt: "Frederick Maryland areas",
  bottom: [
    "It doesn‘t matter if you work out of downtown Frederick, or if you work all of Frederick County, or if you work in all of these areas in addition to servicing nearby communities. We create your location targeting based on where you work and where your customers are."
  ],
  areas: areas
} satisfies ServingNearbyContent;
