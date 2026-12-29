import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";


import {
  Funnel,
  Target,
  Rocket,
  Search,
  Brain,
  Link,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Strategy Before Execution",
    desc: [
      "Before consulting SEO services or campaigns, we first take a moment to understand your business, customers, services, competitors and growth goals."
    ]
  },
  {
    icon: Search,
    title: "Marketing Built Around Search Intent",
    desc: [
      "Rather than chasing keywords just because they‘re searched for, target the searches & themes that your potential customers are interested in."
    ]
  },
  {
    icon: Funnel,
    title: "Local Visibility With a Conversion Focus",
    desc: [
      "It‘s good to rank well – but don‘t just rank, make sure you rank where you should and that visibility points somewhere. Here we tie in local SEO and search visibility with pages and conversion pathways to generate calls, enquiry‘s, bookings and quote requests."
    ]
  },
  {
    icon: Link,
    title: "Multiple Channels Working Together",
    desc: [
      "Your SEO, paid search, content, social, your Web site and your reputation can work together to form an integrated marketing and SEO approach. We identify which mix is appropriate to your business rather than shoehorn each channel into an SEO plan."
    ]
  },
  {
    icon: Rocket,
    title: "Decisions Based on Performance",
    desc: [
      "Marketing should become increasingly efficient. We leverage performance data to spot opportunities, make campaigns smarter, optimize conversion paths and direct resources towards those tactics that deliver tangible results for the business."
    ]
  },
  {
    icon: Brain,
    title: "A Long-Term Growth Mindset",
    desc: [
      "The point is not to generate short-term awareness. We aim to create the building blocks of a digital marketing framework that can grow along with your business in Ocean Springs, as you generate more customers, break into markets and expand."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy a Digital Marketing Partner Focused on Growth?",
  intro: [
    "Hiring a digital marketing agency shouldn‘t just be about sourcing a company for SEO, PPC, social or web design. Just as compelling a proposition though, is how all of these activities will complement one another towards definable business goals.",
    "Geekonomy adopts a strategy-first methodology linking the way you are seen online with the actions that can ultimately generate customers.",
  ],
  card: WhyGeekonomyItems,
} satisfies IconCardLayout;
