import React from 'react';
import { MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section 
      id="hero" 
      className="relative h-screen flex flex-col justify-center items-center text-center px-6 text-white overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Barber Shop Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-lg tracking-tight">
          <span className="bg-gradient-to-r from-brand-green to-brand-teal bg-clip-text text-transparent">Elite</span> Barber Shop
        </h1>
        
        <p className="text-lg md:text-2xl mb-8 text-gray-200 font-light max-w-2xl mx-auto">
          Pl. San Francisco 110, Cusco
          <br />
          <span className="text-brand-green font-medium">Degradado Perfecto • Pet-friendly • Estacionamiento</span>
        </p>
        
        <a
          href="https://wa.me/51993242206?text=¡Hola!%20Quiero%20reservar%20mi%20cita%20en%20Elite%20Barber%20Shop"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 bg-brand-green hover:bg-brand-teal text-white px-8 py-4 rounded-full text-xl font-bold transition-all transform hover:-translate-y-1 hover:shadow-2xl shadow-lg shadow-brand-green/30 border-2 border-transparent hover:border-brand-green/50"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
          <span>Reservar Ahora</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;