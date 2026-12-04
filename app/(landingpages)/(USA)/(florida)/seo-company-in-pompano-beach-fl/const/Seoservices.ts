import {
  Settings,
  FileText,
  Link,
  StickyNote,
  Map,
  Search,
  UserCircle,
} from "lucide-react";

export const Items = [
  {
    icon: UserCircle,
    title: "Google Business Profile Optimization",
    desc: [
      "Your Google Business Profile can be integral in search visibility. We optimize the core components of your profile, including business information, categories, services, descriptions and anything else to enhance a more accurate local presence."
    ]
  },
  {
    icon: Search,
    title: "Local Keyword Research",
    desc: [
      "We find the search terms that match your service, location, and what the customer is looking for. Our investigation can reveal search terms about a service, a location, and more extended queries which give good potential to draw in additional relevant local traffic."
    ]
  },
  {
    icon: StickyNote,
    title: "On-Page SEO",
    desc: [
      "It should be obvious what type of business you are and the areas you service. Our on-page optimization involves optimizing page titles, headings, content, in-site links, metadata and everything else that can appear on page to increase its relevance to specific local searches without compromising its usability."
    ]
  },
  {
    icon: Map,
    title: "Local Citations & Directory Optimization",
    desc: [
      "Your business should have a consistent presence across key directories and sites. We check key listings and ensure that your business name, address, phone number and all location details are published accurately."
    ]
  },
  {
    icon: FileText,
    title: "Local Content Strategy",
    desc: [
      "Develop content around the questions, services and topics that are most applicable to your geographic area. Localized services pages, FAQs and other supporting content can help your site to reflect different parts of the consumer path and increase its relevant search footprint."
    ]
  },
  {
    icon: Link,
    title: "Local Link Building",
    desc: [
      "Links from reputable sites that are related to your site could help increase your website authority and local relevance. We are continually looking into opportunities for relevant link building with industry, local groups, publications and other websites."
    ]
  },
  {
    icon: Settings,
    title: "Technical SEO",
    desc: [
      "Technical problems There are many technical problems which can prevent search engines crawling, understanding and indexing your website. Our technical SEO work will enhance your site‘s structure, mobile usability, page speed, crawlability, indexation and structured data to solidify your local SEO campaign‘s technical SEO base."
    ]
  },
];

export const seoServicesContent = {
  label: "SEO Services",
  heading: "Our Local SEO Services in Pompano Beach",
  intro: [
    "Geekonomy offers a complete locally oriented SEO strategy that will reinforce your online presence and link your business to the people looking for your services and goods in Pompano Beach. We integrate on-web page optimization, local search techniques, content, technical improvements and continuous analysis to establish a more powerful search presence.",
  ],
  card: Items,
} satisfies IconCardLayout;
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
