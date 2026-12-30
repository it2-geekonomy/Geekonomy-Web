import type { IconCardLayout } from "@/lib/constants/Landingpagetypes";
import {
    MapPin,
    FileSearch,
    Wrench,
    MousePointerClick,
    Network,
    Files,
    Link2,
    MapPinned,
    Sparkles,
} from "lucide-react";

export const services = [
    {
        icon: MapPin,
        title: "Local SEO",
        desc: "Enhance your business’s findability among customers looking for your products and services in Carlsbad. Our services optimize your local search presence, Google Business Profile, citations, location, and locally relevant content.",
    },
    {
        icon: FileSearch,
        title: "On-Page SEO",
        desc: "All key website features have been optimized for search intent, entities, topics, and usability. Your title tags, heading elements, internal links, content hierarchy, and page relevance are all integrated to maximize the search engines’ and customers’ understanding of your site.",
    },
    {
        icon: Wrench,
        title: "Technical SEO",
        desc: "Everything begins with a technically sound website. We diagnose and fix crawling and indexing problems, architecture issues, Core Web Vitals, mobile usability, redirection and canonicalization problems, structured data issues, and other technical challenges that prevent your website from performing in organic search.",
    },
    {
        icon: MousePointerClick,
        title: "Website Design & Conversion Optimization",
        desc: "Your site should not just appear professional. We will help your website generate leads. We optimize service pages, landing pages, forms, calls to action, mobile experience, page speeds, and trust signals to make it easy for potential customers to contact your business.",
    },
    {
        icon: Network,
        title: "Semantic SEO",
        desc: "Our approach is to create content based on topics, entities, relationships, and search intent as opposed to just individual keywords. This helps us create topical relevancy and helps search engines better comprehend the areas in which you are an expert, your services, and the problems that your business solves.",
    },
    {
        icon: Files,
        title: "Content SEO",
        desc: "Develop valuable search-intent content to reinforce your commercial pages and establish topical authority. We develop a content ecosystem by seamlessly tying together your service pages, location content, supportive content, and internal link structure to target search engine audiences.",
    },
    {
        icon: Link2,
        title: "Link Building",
        desc: "Build the authority of your website by acquiring relevant and quality links. Our link acquisition efforts aim to create good relevance of your brand with respected websites, publications, local authorities, and other industry-related sources.",
    },
    {
        icon: MapPinned,
        title: "Google Maps SEO",
        desc: "Enhance your visibility in local searches listed on the first page of the Google local search results. Our Local Search Strategy will ensure that your business appears in Google Maps results by creating visibility through business profile enhancement, local relevance, citations, reviews, and local consistency.",
    },
    {
        icon: Sparkles,
        title: "AI Search Optimization",
        desc: "Sights is increasing coverage beyond traditional blue links. We optimize your site’s content, entities, brand signals, and authority signals to increase the discoverability and presentation of your business in next-generation AI search experiences.",
    },
];

export const servicesContent: IconCardLayout = {
  label: "WHAT WE DO",
  heading: "Carlsbad SEO Services That Drive Qualified Leads",
  intro: ["The benefit of ranking higher is getting your business visible to the right customers. Geekonomy integrates technical search engine optimization, content, local search optimization, and authority building to help your business be found where it counts."],
  card: services,
};
