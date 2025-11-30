import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 relative inline-block">
            Nuestros Servicios
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-1.5 bg-gradient-to-r from-brand-green to-brand-teal rounded-full"></div>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.id}
                className="group relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-gray-100"
              >
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-green to-brand-teal transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                
                <div className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 text-brand-teal group-hover:bg-brand-green group-hover:text-white transition-colors duration-300">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-2">{service.title}</h3>
                <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-brand-teal mb-4">
                  {service.price}
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;