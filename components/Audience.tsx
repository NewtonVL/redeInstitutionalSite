import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import Button from './Button';

const Audience: React.FC = () => {
  const points = [
    "Empreendedores que buscam diversificação de receita.",
    "Afiliados profissionais cansados de produtos sem suporte.",
    "Gestores de tráfego que querem produtos com LTV.",
    "Iniciantes dispostos a estudar e aplicar métodos sérios.",
    "Agências que buscam parcerias estratégicas."
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
             <img 
              src="https://picsum.photos/seed/work/800/600" 
              alt="Profissional trabalhando" 
              className="rounded-xl shadow-2xl"
            />
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-64 h-64 bg-brand-orange opacity-10 rounded-full blur-3xl -z-10"></div>
          </div>
          
          <div className="order-1 lg:order-2 mb-12 lg:mb-0">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Para quem é a R.E.D.E.?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Não somos para aventureiros. Nossa comunidade é formada por pessoas que encaram o mercado digital como um negócio, não como uma aposta de sorte.
            </p>
            
            <ul className="space-y-4 mb-10">
              {points.map((point, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-brand-orange flex-shrink-0 mr-3" />
                  <span className="text-gray-700 font-medium">{point}</span>
                </li>
              ))}
            </ul>

            <Button>
              Verificar se tenho o perfil
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Audience;