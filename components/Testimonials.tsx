import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonios" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 relative inline-block">
            Experiencia Única
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1.5 bg-gradient-to-r from-brand-green to-brand-teal rounded-full"></div>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div 
              key={item.id} 
              className="bg-gradient-to-br from-brand-green to-brand-teal p-8 rounded-3xl shadow-xl text-white relative transform transition-transform hover:scale-105"
            >
              <Quote className="absolute top-6 right-6 text-white/20 w-12 h-12" />
              <div className="flex gap-1 mb-6 text-yellow-300">
                {'★★★★★'}
              </div>
              <p className="text-lg italic font-light mb-6 opacity-95 leading-relaxed">
                "{item.text}"
              </p>
              <div className="font-bold text-lg border-t border-white/20 pt-4 inline-block">
                {item.author}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;