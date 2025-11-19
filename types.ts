import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProcessStep {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface WhyMeItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PortfolioItem {
  url: string;
  name: string;
  image: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  description: string[];
}

export interface TestimonialItem {
  text: string;
  author: string;
}