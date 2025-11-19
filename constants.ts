import { 
  Code, Palette, Plug, BarChart, Globe, 
  Search, PenTool, Rocket, TrendingUp, 
  ShieldCheck, MessageCircle, UserCheck, Star 
} from 'lucide-react';
import { ServiceItem, ProcessStep, WhyMeItem, PortfolioItem, ExperienceItem, TestimonialItem } from './types';

export const HERO_CONTENT = {
  name: "Arsalan Yousaf",
  title: "Professional Shopify Store Developer, Designer & E-Commerce Manager",
  description: "I build high-converting, beautifully designed Shopify stores that help brands grow faster, sell smarter, and scale confidently. With years of hands-on experience managing Shopify, Amazon, Walmart, and eBay operations, I bring a full-stack understanding of e-commerce success — from design and development to optimization and long-term growth strategy.",
  stats: [
    { label: "E-Commerce Experts Led", value: "80+" },
    { label: "Years Managing Shopify Ecosystems", value: "3+" },
    { label: "Multi-Platform Growth Results", value: "Proven" },
  ]
};

export const ABOUT_CONTENT = {
  title: "Transforming Online Stores Into High-Performing Sales Engines",
  paragraph: "I’m Arsalan Yousaf, an e-commerce specialist and Shopify expert with deep experience in store development, optimization, and multi-channel management. I’ve led large e-commerce teams, supervised operations across 80+ specialists, and helped brands build profitable, future-ready online stores across Shopify, Walmart, eBay & Amazon. My approach blends creative UI/UX design with data-driven strategy — ensuring every Shopify store I build is visually stunning, fast, and built to convert.",
  highlights: [
    "Shopify Store Development Expert",
    "UI/UX Focused Design Approach",
    "Multi-Platform E-Commerce Manager"
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    title: "Custom Shopify Store Development",
    description: "Pixel-perfect, responsive stores built from scratch.",
    icon: Code
  },
  {
    title: "Shopify Theme Design & Customization",
    description: "Full redesigns, UX improvements, and branded theme customization.",
    icon: Palette
  },
  {
    title: "Shopify App Integration & Custom Solutions",
    description: "App setup, workflow automation, and custom features.",
    icon: Plug
  },
  {
    title: "SEO & Performance Optimization",
    description: "Faster speed, stronger ranking, and higher conversions.",
    icon: TrendingUp
  },
  {
    title: "Full Shopify Store Management",
    description: "Hands-free store operations, listing optimization, and analytics tracking.",
    icon: BarChart
  }
];

export const PROCESS: ProcessStep[] = [
  {
    title: "Discovery & Strategy",
    description: "Understanding brand goals & building a roadmap.",
    icon: Search
  },
  {
    title: "Design & Development",
    description: "Creating a beautiful, conversion-driven Shopify store.",
    icon: PenTool
  },
  {
    title: "Testing & Launch",
    description: "Ensuring flawless performance across all devices.",
    icon: Rocket
  },
  {
    title: "Post-Launch Optimization",
    description: "SEO, speed, UX updates & ongoing improvements.",
    icon: Globe
  }
];

export const WHY_ME: WhyMeItem[] = [
  {
    title: "Proven E-Commerce Experience",
    description: "Years of professional experience across Shopify, Walmart, eBay, and Amazon.",
    icon: Star
  },
  {
    title: "Tailored, High-Converting Shopify Stores",
    description: "Every store is built with clean design, speed, and conversion psychology.",
    icon: Palette
  },
  {
    title: "Transparent & Professional Communication",
    description: "Clear updates, collaborative workflow, and client-first mindset.",
    icon: MessageCircle
  },
  {
    title: "Data-Driven Strategy",
    description: "All decisions backed by analytics, UX data, and performance metrics.",
    icon: BarChart
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  { name: "mythrojan.com", url: "https://mythrojan.com", image: "https://picsum.photos/600/400?random=1" },
  { name: "usjewels.com", url: "https://usjewels.com", image: "https://picsum.photos/600/400?random=2" },
  { name: "roadkilltshirts.com", url: "https://roadkilltshirts.com", image: "https://picsum.photos/600/400?random=3" },
  { name: "supremelabs.co.uk", url: "https://supremelabs.co.uk", image: "https://picsum.photos/600/400?random=4" },
  { name: "gardeniacanada.com", url: "https://gardeniacanada.com", image: "https://picsum.photos/600/400?random=5" },
  { name: "eventstable.com", url: "https://eventstable.com", image: "https://picsum.photos/600/400?random=6" },
  { name: "mymoonlite.com", url: "https://mymoonlite.com", image: "https://picsum.photos/600/400?random=7" },
  { name: "theshadeshut.com", url: "https://theshadeshut.com", image: "https://picsum.photos/600/400?random=8" },
  { name: "californiaessentials.net", url: "https://californiaessentials.net", image: "https://picsum.photos/600/400?random=9" },
  { name: "doggieoftheday.com", url: "https://doggieoftheday.com", image: "https://picsum.photos/600/400?random=10" },
  { name: "crystalquest.com", url: "https://crystalquest.com", image: "https://picsum.photos/600/400?random=11" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "General Manager",
    company: "CP Solutions BPO LLC",
    description: [
      "Led 80+ e-commerce specialists across Amazon, Walmart, Shopify & more.",
      "Focused on strategic operations, sales growth, and team leadership."
    ]
  },
  {
    role: "Supervisor",
    company: "Spectrum BPO",
    description: [
      "Managed a team of 10 specialists handling Shopify, Amazon, Walmart & eBay operations."
    ]
  },
  {
    role: "E-Commerce Specialist",
    company: "Spectrum BPO",
    description: [
      "Optimized Shopify, Walmart & eBay listings, conducted market research, and improved conversions."
    ]
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    text: "Arsalan transformed our Shopify store with better design, structure, and performance.",
    author: "Client Name"
  },
  {
    text: "Professional, detail-oriented, and truly understands e-commerce growth.",
    author: "Client Name"
  }
];

export const CONTACT_INFO = {
  phone: "03319365567",
  email: "shaniarya620@gmail.com",
  linkedin: "linkedin.com/in/arsalan-yousaf-1a0a18215"
};