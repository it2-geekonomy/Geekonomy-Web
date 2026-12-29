import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
  Search,
  ChartColumnIncreasing,
  Funnel,
  Eye,
  Target,
  Settings,
} from "lucide-react";

export const Items = [
  {
    icon: Settings,
    title: "Strategy Built Around Your Business",
    desc: [
      "Your SEO campaign should reflect your services, customers, competition and goals. We develop a unique plan instead of a “One fits all” concept for each business."
    ]
  },
  {
    icon: Search,
    title: "Local Search + Organic SEO Working Together",
    desc: [
      "Local visibility is easily skewed in favor of organic performance. Your website and local listing are being optimized together creating additional opportunities for appearing in that prospect‘s search results."
    ]
  },
  {
    icon: Target,
    title: "Focus on Qualified Traffic",
    desc: [
      "A higher volume of traffic does not necessarily equal more business. We target the most relevant keywords and search intents that your prospects are searching for, increasing the chances that they will call you."
    ]
  },
  {
    icon: Eye,
    title: "Transparent Reporting",
    desc: [
      "You want to understand where your money is being used in your SEO. We provide simple to understand reporting on important metrics, open tasks, opportunities and considerations."
    ]
  },
  {
    icon: Funnel,
    title: "Continuous Optimization",
    desc: [
      "The search algorithms, competitors, customers, even your business, evolve over time. We continuously review the performance and adapt our approach to maximize the possibility of new opportunities."
    ]
  },
  {
    icon: ChartColumnIncreasing,
    title: "SEO That Supports Long-Term Growth",
    desc: [
      "We want to command a more dominating presence in the search results that supports long term opportunities. It begins at the technical level, content, local presence and authority."
    ]
  },
];

export const differentContent = {
  label: "Differents",
  heading: "What Makes Geekonomy Different From Other SEO Companies?",
  intro: [
    "Choosing an SEO partner, sifting an SEO campaign isn‘t simply who can rank your business higher. The successful campaign will incorporate local SEO, advanced technical knowledge, content marketing and a commitment to constant results – and the right company will adapt those to your company‘s requirements and objectives. This is where Geekonomy really excels."
  ],
  card: Items
} satisfies IconCardLayout;
