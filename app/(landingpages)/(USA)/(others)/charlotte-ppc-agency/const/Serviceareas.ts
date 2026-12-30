import type { ServingNearbyContent } from "@/lib/constants/Landingpagetypes";
export const areas = [
  "Charlotte",
  "Matthews",
  "Huntersville",
  "Concord",
  "Gastonia",
  "Fort Mill",
  "Pineville",
  "Indian Trail",
  "Rock Hill",
];

export const areasContent = {
  label: "Charlotte, NC & Surrounding Areas",
  heading: "PPC Management for Charlotte, NC & Surrounding Areas",
  intro: [
    "In Charlotte, businesses will have more and more customers flocking in from the local market; get their PPC campaign displayed to the right person at the right place. Geekonomy brings geographic targeting and location-based campaign strategy into use for Charlotte businesses to draw in the right prospects in their service areas.",
    "Our local PPC strategies can support businesses serving areas such as:",
  ],
  image: "https://pub-67a4c50822e240c78b2f040321a1da26.r2.dev/landing-pages/image-1.png",
  imageAlt: "Map of San Diego County service areas",
  areas,
  detailCards: [
    {
      title: "Location + Intent Together",
      desc: "No matter if you’re located in Charlotte or reaching out to surrounding areas, PPC campaigns can be targeted by the locations, products, and services that bring in the greatest leads.",
    },
    {
      title: "Less Waste, More Relevance",
      desc: "Structured on the locations, products and services that offer the best opportunities for your business.",
    },
  ],
} satisfies ServingNearbyContent;
