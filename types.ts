import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  price: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  id: string;
  text: string;
  author: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  type: 'whatsapp' | 'phone' | 'instagram' | 'tiktok' | 'payment' | 'maps';
}

export interface NavItem {
  label: string;
  href: string;
}