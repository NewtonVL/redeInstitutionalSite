import React from 'react';
import SectionHeader from './SectionHeader';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Cadastro e Análise',
      desc: 'Você realiza seu cadastro na nossa landing page oficial. Nossa equipe pode validar seu perfil para garantir o alinhamento.'
    },
    {
      num: '02',
      title: 'Onboarding & Treinamento',
      desc: 'Acesso imediato à área de membros, onde você entenderá as regras, os produtos e as estratégias iniciais.'
    },
    {
      num: '03',
      title: 'Seleção de Estratégia',
      desc: 'Defina qual funil de vendas se adapta melhor ao seu momento (orgânico, tráfego pago, influencer, etc).'
    },
    {
      num: '04',
      title: 'Execução e Escala',
      desc: 'Aplicação prática com acompanhamento de métricas. Otimização constante para buscar a escala.'
    }
  ];

  return (
    <section id="como-funciona" className="py-20 bg-brand-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="Como funciona" 
          subtitle="Um caminho claro e estruturado para sua jornada."
          light={true}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-gray-800 -z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 bg-brand-darkGray p-6 rounded-lg border border-gray-700 h-full flex flex-col">
              <div className="w-12 h-12 bg-brand-orange text-white text-xl font-bold rounded-full flex items-center justify-center mb-6 shadow-lg shadow-orange-900/50">
                {step.num}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;