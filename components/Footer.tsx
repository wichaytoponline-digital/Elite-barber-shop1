import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8 text-center">
      <div className="max-w-6xl mx-auto px-6">
        <p className="mb-2">© {new Date().getFullYear()} Elite Barber Shop Cusco. Todos los derechos reservados.</p>
        <p className="text-sm">Diseñado con estilo.</p>
      </div>
    </footer>
  );
};

export default Footer;