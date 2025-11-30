import { Scissors, Zap, User, Star, MapPin, Phone, Instagram, Video, CreditCard, Navigation } from 'lucide-react';
import { Service, Testimonial, SocialLink, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Corte Clásico',
    price: 'S/ 25',
    description: 'Estilo que nunca pasa de moda, perfecto para cualquier ocasión.',
    icon: Scissors,
  },
  {
    id: '2',
    title: 'Degradado Perfecto',
    price: 'S/ 30',
    description: 'Precisión milimétrica con navaja profesional y acabado limpio.',
    icon: Zap,
  },
  {
    id: '3',
    title: 'Tratamiento Barba',
    price: 'S/ 25',
    description: 'Aceites naturales, toalla caliente y modelado profesional.',
    icon: User,
  },
  {
    id: '4',
    title: 'Experiencia VIP',
    price: 'S/ 50',
    description: 'Corte completo + barba + masaje facial relajante.',
    icon: Star,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    text: "El degradado más perfecto que he tenido. Ambiente increíble y pet-friendly.",
    author: "Juan Carlos R.",
  },
  {
    id: '2',
    text: "Barberos expertos que entienden tu estilo. Estacionamiento incluido, súper cómodo.",
    author: "María López",
  },
  {
    id: '3',
    text: "Cada visita es memorable. Resaltan tu personalidad en cada corte. 100% recomendado.",
    author: "Carlos Mendoza",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'wa',
    label: 'WhatsApp',
    url: 'https://wa.me/51993242206?text=¡Hola!%20Elite%20Barber%20Shop',
    type: 'whatsapp',
  },
  {
    id: 'call',
    label: 'Llamar',
    url: 'tel:+51993242206',
    type: 'phone',
  },
  {
    id: 'ig',
    label: 'Instagram',
    url: 'https://www.instagram.com/p/DLAZcYyRH4g/?igsh=bHM3YjJoZjRwbGE3',
    type: 'instagram',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@elitebarbershop10/video/7538929187202043141',
    type: 'tiktok',
  },
  {
    id: 'yape',
    label: 'Yape/Plin',
    url: 'https://wa.me/51993242206?text=Pagué%20Yape/Plin%20a%205193242206',
    type: 'payment',
  },
  {
    id: 'maps',
    label: 'Waze/Maps',
    url: 'https://www.google.com/maps/dir/?api=1&destination=-13.518469248629241,-71.9809327613491',
    type: 'maps',
  },
];

export const CONTACT_INFO = {
  address: "Pl. San Francisco 110, Cusco 08002",
  plusCode: "F2J9+GJ",
  phone: "+51 993 242 206",
  hours: "Lun-Dom 9AM-9PM",
  features: ["Estacionamiento Disponible", "Pet-Friendly (Mascotas bienvenidas)"],
};