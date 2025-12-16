import React from 'react';
import { Target, Eye, Heart } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Values: React.FC = () => {
  const cards = [
    {
      icon: Target,
      title: 'Missão',
      description: 'Capacitar e conectar empreendedores digitais fornecendo estrutura, conhecimento e ferramentas para que construam negócios sustentáveis e éticos.'
    },
    {
      icon: Eye,
      title: 'Visão',
      description: 'Ser a principal referência de qualidade e integridade no mercado de afiliação da América Latina até 2030.'
    },
    {
      icon: Heart,
      title: 'Valores',
      description: 'Transparência radical, colaboração estratégica, foco em resultados, ética inegociável e inovação constante.'
    }
  ];

  return (
    <section id="valores" className="py-20 bg-brand-darkGray text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="Nossa Bússola Estratégica" 
          subtitle="Os princípios que guiam cada decisão dentro da R.E.D.E."
          light={true}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {cards.map((card, index) => (
            <div key={index} className="bg-brand-black p-8 rounded-xl border border-gray-800 hover:border-brand-orange transition-all duration-300 hover:transform hover:-translate-y-1 group">
              <div className="inline-flex items-center justify-center p-3 bg-brand-orange/10 rounded-lg mb-6 group-hover:bg-brand-orange/20 transition-colors">
                <card.icon className="h-8 w-8 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{card.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;