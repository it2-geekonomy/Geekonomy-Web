import {
  Target,
  BarChart3,
  Settings,
  FileText,
  TrendingUp,
  Rocket,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const WhyGeekonomyItems = [
  {
    icon: Target,
    title: "Customized SEO Strategy",
    desc: [
      "We develop strategies based on your industry, services, target audience, competitors, and current website performance instead of using a generic campaign for every business."
    ]
  },
  {
    icon: BarChart3,
    title: "Transparent Reporting",
    desc: [
      "Regular reporting helps you understand the work being completed and how your organic search presence is developing over time."
    ]
  },
  {
    icon: Settings,
    title: "Technical & Local SEO",
    desc: [
      "We combine technical website improvements with local search optimization to address both search engine accessibility and location-based visibility."
    ]
  },
  {
    icon: FileText,
    title: "Conversion-Focused Content",
    desc: [
      "Our content strategy focuses on attracting relevant visitors while giving them clear, useful information that supports their decision-making process."
    ]
  },
  {
    icon: TrendingUp,
    title: "Data-Driven Optimization",
    desc: [
      "SEO requires ongoing refinement. We monitor performance data, identify opportunities, and adjust strategies as search trends and business priorities evolve."
    ]
  },
  {
    icon: Rocket,
    title: "Long-Term Organic Growth",
    desc: [
      "Rather than relying on short-term tactics, Geekonomy focuses on building a stronger website, useful content, relevant authority, and a sustainable organic search foundation."
    ]
  },
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy for SEO?",
  intro: [
    "Choosing an SEO partner means looking beyond promises of rankings and focusing on a strategy that aligns with your website, customers, and business objectives. Geekonomy takes a practical, data-informed approach that combines technical SEO, content, local optimization, and ongoing improvements.",
    "When working with a seo company casselberry, businesses need a strategy that can adapt as search behavior, competitors, and business priorities change. Our approach is built around understanding your current search presence and identifying opportunities for sustainable growth.",
  ],
  card: WhyGeekonomyItems,
} satisfies IconCardLayout;