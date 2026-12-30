import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  MapPin,
  Settings,
  FileText,
  Link,
  Funnel,
  StickyNote,
  ALargeSmall,
  Link2,
} from "lucide-react";

export const Items = [
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "A well-structured website helps search engines understand your pages more efficiently while providing a seamless experience to your users. We analyze every critical technical aspect related to the performance of your website including site architecture, crawlability, indexability, page speed and mobile usability, redirections and many more."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "We work on the crucial on page factors such as title tags, headings, URL structure, page structure, internal linking and relevant keywords. We try to ‘enhance’ the usefulness of the web page for the visitors and convey the ‘theme’ and ‘purpose’ of the page to search engines."
    ]
  },
  {
    icon: MapPin,
    title: "Local SEO",
    desc: [
      "Local SEO is beneficial to any business that caters to the residents of Enfield and surrounding areas. Geekonomy optimizes your website, business details, local signals and geographically relevant content for a consolidated local search identity."
    ]
  },
  {
    icon: FileText,
    title: "SEO Content Strategy",
    desc: [
      "Informative Content puts your website in a position to provide potential buyers with the information they are seeking before buying your services. Our content strategies are created with search intent, topical relevance and your services in mind and allow your website to efficiently build out the information around the key topics."
    ]
  },
  {
    icon: ALargeSmall,
    title: "Keyword Research",
    desc: [
      "We conduct keyword research that pinpoints the terms most relevant to your customers’ needs, the level of competition, the geographic focus, and your company‘s objectives. Instead of inserting keywords throughout your pages, we use this data to know what topics to optimize for."
    ]
  },
  {
    icon: Link2,
    title: "Internal Linking",
    desc: [
      "A strategic internal linking structure allows users to find connected content and also provides further context to the search engines about the relationship between pages. We look for relevant linking opportunities to make the website more related and interconnected."
    ]
  },
  {
    icon: Link,
    title: "Authority & Link Building",
    desc: [
      "To build website authority an SEO campaign needs to send positive signals which are relevant and trustworthy. Geekonomy‘s SEO campaigns can design and introduce suitable backlinks and digital authority activities to enhance your website‘s strength gradually."
    ]
  },
  {
    icon: Funnel,
    title: "Conversion Rate Optimization",
    desc: [
      "Increased organic traffic does not necessarily lead to increased customers. We evaluate critical conversion components including calls to action, landing page architecture, forms, messaging and usability."
    ]
  },
];

export const servicesContent = {
  label: "SEO Services",
  heading: "Our Enfield SEO Services",
  intro: [
    "Geekonomy offers an integrated SEO service to increase your website‘s visibility and content relevance to attract and convert more high-quality prospects. Rather than focusing on one single optimization, Geekonomy works at technical, content, local search optimization and constant tracking level, to strengthen your natural search machine."
  ],
  card: Items
} satisfies IconCardLayout;
