import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Phone, Instagram, Video, CreditCard, MapPin, MessageCircle } from 'lucide-react';

const getIcon = (type: string) => {
  switch(type) {
    case 'whatsapp': return MessageCircle;
    case 'phone': return Phone;
    case 'instagram': return Instagram;
    case 'tiktok': return Video; // Fallback for TikTok
    case 'payment': return CreditCard;
    case 'maps': return MapPin;
    default: return MessageCircle;
  }
};

const getColors = (type: string) => {
  switch(type) {
    case 'whatsapp': return 'bg-[#25D366] hover:bg-[#128C7E]';
    case 'phone': return 'bg-blue-600 hover:bg-blue-700';
    case 'instagram': return 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#cc2366] hover:opacity-90';
    case 'tiktok': return 'bg-black hover:bg-gray-800';
    case 'payment': return 'bg-[#00a651] hover:bg-[#008f45]'; // Yape green
    case 'maps': return 'bg-[#28a745] hover:bg-[#218838]';
    default: return 'bg-gray-600';
  }
};

const ContactButtons: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">📲 Contáctanos Fácil</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {SOCIAL_LINKS.map((link) => {
            const Icon = getIcon(link.type);
            const colorClass = getColors(link.type);
            
            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${colorClass} text-white py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group`}
              >
                <Icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactButtons;