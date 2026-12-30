import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
    Settings,
    Search,
    Target,
    Share2,
    Monitor,
    Users,
    ChartColumnIncreasing,
} from "lucide-react";

export const services = [
    {
        num: "01",
        icon: Target,
        title: "Google Ads Management",
        desc: "Develop and direct Google Ads campaigns to target potential customers when they are seeking what you have to offer. We enhance targeting, ad groups, bids, budgets, and search terms for greater campaign effectiveness.",
    },
    {
        num: "02",
        icon: Settings,
        title: "PPC Campaign Management",
        desc: "Run your paid media campaigns from planning to implementation to ongoing campaign optimization. Regularly analyze campaigns to find ways to gain more quality traffic and conversions at a lower cost.",
    },
    {
        num: "03",
        icon: Search,
        title: "Keyword Research & Intent Targeting",
        desc: "Identify keywords with high value and fit, in relation to relevance, competition, and buyer intent. We group our keywords into various phases of the purchase process while implementing negative keywords to avoid irrelevant clicks.",
    },
    {
        num: "04",
        icon: Share2,
        title: "Search & Display Advertising",
        desc: "It is useful to reach potential customers in Google Search at the time they are searching for what you offer and use Display campaigns to create awareness or re-engage previous website visitors.",
    },
    {
        num: "05",
        icon: Users,
        title: "Remarketing",
        desc: "Reach out to previous visitors and ad responders. Remarketing campaigns keep your business/website in front of interested prospects so they’ll return and take action.",
    },
    {
        num: "06",
        icon: Monitor,
        title: "Landing Page Optimization",
        desc: "Paid traffic demands a destination that converts. We review the messaging, calls to action, forms, page experience, and conversion paths of landing pages.",
    },
    {
        num: "07",
        icon: ChartColumnIncreasing,
        title: "PPC Reporting & Optimization",
        desc: "Monitor campaign success using key performance metrics: conversions, cost per lead, click-through rate, conversion rate, and return on ad spend. Continually optimize campaigns so they adapt to changing search habits and performance metrics.",
    },
];

export const servicesContent = {
  label: "WHAT WE DO",
  heading: "PPC Services Built for Charlotte Businesses",
  intro: ["Geekonomy offers complete PPC management from Charlotte to help businesses reach people actively searching for what they have to offer. Campaign architecture, keyword research, conversion measurement, and ongoing program optimization everything related to your paid search program is designed to be the most effective for your campaign."],
  card: services,
} satisfies IconCardLayout;
