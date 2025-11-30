import React from 'react';
import { CONTACT_INFO } from '../constants';
import { MapPin, Phone, Clock, Car, Dog } from 'lucide-react';

const MapSection: React.FC = () => {
  return (
    <section id="contacto" className="py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto bg-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl text-white">
        <div className="p-8 md:p-12 text-center">
          <div className="flex justify-center mb-4">
            <MapPin className="w-12 h-12 text-brand-green" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">{CONTACT_INFO.address.split(',')[0]}</h2>
          <p className="text-xl text-gray-300 mb-12">{CONTACT_INFO.address.split(',').slice(1).join(', ')} • Code: {CONTACT_INFO.plusCode}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center mb-12">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Phone className="text-brand-green" />
              </div>
              <div>
                <strong className="block text-lg">Contacto</strong>
                <span className="text-gray-300">{CONTACT_INFO.phone}</span>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Clock className="text-brand-green" />
              </div>
              <div>
                <strong className="block text-lg">Horario</strong>
                <span className="text-gray-300">{CONTACT_INFO.hours}</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Car className="text-brand-green" />
              </div>
              <div>
                <strong className="block text-lg">Estacionamiento</strong>
                <span className="text-gray-300">Disponible</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Dog className="text-brand-green" />
              </div>
              <div>
                <strong className="block text-lg">Pet-Friendly</strong>
                <span className="text-gray-300">Mascotas bienvenidas</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="w-full h-[400px] md:h-[500px] grayscale hover:grayscale-0 transition-all duration-500">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.5!2d-71.9809327613491!3d-13.518469248629241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDMxJzA1LjciUyA3McKwNTgnNTguMiJX!5e0!3m2!1ses!2spe!4v1732999999999" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación Elite Barber Shop"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default MapSection;