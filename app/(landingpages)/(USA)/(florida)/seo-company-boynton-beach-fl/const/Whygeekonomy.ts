import {
  MapPin,
  Settings,
  FileText,
  BarChart,
  TrendingUp,
} from "lucide-react";
import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";

export const WhyGeekonomyItems = [
  {
    icon: MapPin,
    title: "Local SEO Expertise",
    desc: [
      "We examine the elements that affect local search, including website optimization, local content creation, Google Business Profile optimization, and local search signals."
    ]
  },
  {
    icon: Settings,
    title: "Customized Strategy",
    desc: [
      "No two businesses have the same services, customers, competitors and growth goals. We develop an SEO plan around your field, and recognize opportunities that are right for you."
    ]
  },
  {
    icon: FileText,
    title: "Clear Communication",
    desc: [
      "SEO is an ongoing process of many activities. We offer transparency by detailing what efforts are being put in place and what KPIs we are keeping an eye on."
    ]
  },
  {
    icon: BarChart,
    title: "Measurable SEO Campaigns",
    desc: [
      "We track the position of all the keywords which we target, the organic traffic across the website, as well as local results and conversions which occur. This helps us determine how well our campaign is doing and optimize it accordingly."
    ]
  },
  {
    icon: TrendingUp,
    title: "Long-Term Growth Approach",
    desc: [
      "Establishing ongoing search visibility requires ongoing work. At Geekonomy, we are an SEO company Boynton Fl dedicated to delivering ongoing improvements to your optimization."
    ]
  }
];

export const whyGeekonomyContent = {
  label: "Why Geekonomy",
  heading: "Why Choose Geekonomy as Your SEO Partner?",
  intro: [
    "Ensure your SEO strategy is not a separate marketing activity, but aligns with your overall business objectives. Geekonomy links local search optimization with a pragmatic approach based on visibility, targeted traffic and potential opportunities.",
  ],
  card: WhyGeekonomyItems,
} satisfies IconCardLayout;