import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";


import {
  Eye,
  Search,
  MapPin,
  Settings,
  Scale,
  Funnel,
} from "lucide-react";

export const Items = [
  {
    icon: MapPin,
    title: "Understand Your Local Market",
    desc: [
      "We analyze your product or services, your customers, competitors, geographical coverage and your online presence or reputation to see how you can make the most out of your business."
    ]
  },
  {
    icon: Search,
    title: "Find the Searches That Matter",
    desc: [
      "Not all keywords are created equal. We find the search queries that relate to your services, customer needs, locations, and purchasing signs so your marketing dollars are spent on opportunities that will bring business."
    ]
  },
  {
    icon: Eye,
    title: "Strengthen Local Search Visibility",
    desc: [
      "Your website and Google Business Profile must showcase the full scope of services you provide and your service areas. We help you broadcast relevant business information, service pages, local signals, and content so you will be more visible when your business services relevant searches especially through social media management."
    ]
  },
  {
    icon: Funnel,
    title: "Turn Visitors Into Enquiries",
    desc: [
      "A campaign doesn’t just end with rankings or traffic. We optimize the entire journey from the search results through to the website to enquiry, making it as easy as possible for the potential customer to call, request a quotation or book an appointment."
    ]
  },
  {
    icon: Scale,
    title: "Measure Business Performance",
    desc: [
      "We track important indicators of organic visibility and local search results; website traffic, calls, inquiries, conversion rate, qualified leads, cost of acquisition, etc to actually know what is making a difference."
    ]
  },
  {
    icon: Settings,
    title: "Continuously Refine the Strategy",
    desc: [
      "Customer behavior and results are constantly evolving. Continuous analysis will tell you what is working, where there is an opportunity for growth, and whether certain elements of your digital marketing campaign need to be optimized or expanded."
    ]
  },
];

export const digitalGrowthContent = {
  label: "Digital Growth Strategy",
  heading: "A Local-First Digital Marketing Strategy for Ocean Springs",
  intro: ["It‘s about what your customers are looking for locally and what they need before they even call you in the first place. If you own a business in Ocean Springs, you‘ll want to develop a local search engine marketing plan but keep your overall business focus and revenue in mind."],
  card: Items,
} satisfies IconCardLayout;
