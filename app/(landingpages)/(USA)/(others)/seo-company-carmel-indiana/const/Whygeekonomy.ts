import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Target,
  Search,
  Layers,
  Handshake,
  BarChart3,
  Sprout,
} from "lucide-react";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "A Strategy Built Around Your Business",
    desc: [
      "Your SEO campaign is influenced by your services, customers, competitors, target locations and growth plans. It is not designed using a cookie-cutter list of steps."
    ]
  },
  {
    icon: Search,
    title: "Local & Organic SEO Working Together",
    desc: [
      "Carmel users may find you through regular organic results, Google Maps, brand-name searches or a search for a service you offer. We group these journeys into one strategy rather than separating local and organic SEO activities."
    ]
  },
  {
    icon: Layers,
    title: "Technical, Content & Authority Expertise",
    desc: [
      "Sustainable search growth is achieved when all areas of your website work in harmony. We incorporate technical SEO, search intent research, content planning, internal linking, local SEO and authority building into one coordinated campaign."
    ]
  },
  {
    icon: Handshake,
    title: "Focus on Business Outcomes",
    desc: [
      "Rankings matter, but they are not the ultimate goal. Our emphasis is on improving qualified visibility and generating opportunities for visitors to contact you through enquiries, calls, appointments and quote requests, then become customers."
    ]
  },
  {
    icon: BarChart3,
    title: "Clear, Actionable Reporting",
    desc: [
      "You should know what work is being done, why it matters and what the data is telling you. We report on progress that makes sense and identify the next steps for continued growth."
    ]
  },
  {
    icon: Sprout,
    title: "Built for Long-Term Search Growth",
    desc: [
      "Search visibility is a process. Instead of shortcuts and ranking guarantees, we build a stronger technical foundation, useful content, local signals, authority and an experience designed to convert."
    ]
  },
];

export const whyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as Your Carmel SEO Company?",
  intro: [
    "But selecting an SEO partner is not just about finding someone who can help your business rank higher. It‘s about selecting a partner who has a clear understanding of how and has a proven track record of using technical SEO, content, local SEO, the overall experience of your website, and conversions to help achieve your business objectives.",
    "Geekonomy adopts a strategy-first approach to SEO, beginning with where you already rank in search results and moving forward to target the areas most meaningful to your business."
  ],
  bottom: [
    "When you are shopping for the Carmel SEO agency that is right for you, find one that will be able to articulate the plan behind the work, not just give you a list of tasks they will do each month. Geekonomy‘s method of operation is aimed at tying your SEO activity in with your larger goal to grow your business."
  ],
  card: WhyGeekonomyItems
} satisfies IconCardLayout;
