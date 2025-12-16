import React from 'react';
import SectionHeader from './SectionHeader';
import { ShieldCheck, TrendingUp, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader 
              title="O que é a R.E.D.E." 
              subtitle="Mais do que um grupo, somos um ecossistema de governança e oportunidade."
              align="left"
            />
            <div className="prose prose-lg text-gray-600">
              <p className="mb-6">
                A <strong>Rede de Empreendedores Digitais Estratégicos</strong> nasceu da necessidade de elevar o nível do mercado de afiliação e vendas diretas no Brasil.
              </p>
              <p className="mb-6">
                Funcionamos como uma instituição que centraliza as melhores práticas, oferece ferramentas validadas e conecta pessoas comprometidas com resultados reais, longe de promessas vazias.
              </p>
              
              <div className="mt-8 space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <ShieldCheck className="h-6 w-6 text-brand-orange" />
                  </div>
                  <p className="ml-3 text-base text-gray-700 font-medium">Segurança jurídica e operacional.</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Users className="h-6 w-6 text-brand-orange" />
                  </div>
                  <p className="ml-3 text-base text-gray-700 font-medium">Comunidade qualificada e engajada.</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-brand-orange" />
                  </div>
                  <p className="ml-3 text-base text-gray-700 font-medium">Foco em performance e LTV (Lifetime Value).</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
             <div className="absolute -inset-4 bg-brand-orange/10 rounded-2xl transform rotate-3"></div>
             <img 
              src="https://picsum.photos/seed/meeting/600/800" 
              alt="Reunião estratégica" 
              className="relative rounded-lg shadow-2xl object-cover w-full h-auto"
            />
            <div className="absolute bottom-10 -left-6 bg-white p-6 rounded-lg shadow-xl max-w-xs border-l-4 border-brand-orange">
              <p className="text-gray-900 font-bold text-lg">"Por que existimos?"</p>
              <p className="text-gray-600 text-sm mt-2">
                Para combater a desinformação e profissionalizar o empreendedorismo digital através da estratégia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;