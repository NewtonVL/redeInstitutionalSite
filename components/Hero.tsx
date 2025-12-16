import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-brand-black h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/business/1920/1080"
          alt="Office Background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-brand-black"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight mb-6">
          <span className="block">Empreendedorismo Digital</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-orange-300">
            Estratégico e Confiável
          </span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-300 mb-10">
          A R.E.D.E. é o ponto de encontro para quem busca profissionalismo, ética e crescimento estruturado no mercado digital.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button variant="primary">
            Quero fazer parte
          </Button>
          <Button variant="white" href="#sobre">
            Conhecer a instituição
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;