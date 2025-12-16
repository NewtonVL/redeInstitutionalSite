import React from 'react';
import SectionHeader from './SectionHeader';
import { BookOpen, Briefcase, Network, Cpu, Award, Globe } from 'lucide-react';

const features = [
  {
    icon: Network,
    title: 'Networking Qualificado',
    description: 'Acesso a uma rede de profissionais que já atuam no mercado, facilitando parcerias e troca de inteligência.'
  },
  {
    icon: Cpu,
    title: 'Ferramentas Exclusivas',
    description: 'Tecnologia proprietária e parcerias com plataformas para otimizar suas campanhas e gestão.'
  },
  {
    icon: BookOpen,
    title: 'Educação Continuada',
    description: 'Treinamentos, workshops e masterclasses focados em estratégia de tráfego, copy e vendas.'
  },
  {
    icon: Briefcase,
    title: 'Produtos Validados',
    description: 'Esteira de produtos com alta conversão e suporte dedicado aos afiliados.'
  },
  {
    icon: Award,
    title: 'Gamificação & Prêmios',
    description: 'Reconhecimento por meritocracia. Quem gera resultado é premiado e destacado.'
  },
  {
    icon: Globe,
    title: 'Expansão Internacional',
    description: 'Estratégias preparadas para escala global, não limitando seu negócio apenas ao mercado local.'
  }
];

const Ecosystem: React.FC = () => {
  return (
    <section id="ecossistema" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          title="Nosso Ecossistema" 
          subtitle="Uma infraestrutura completa desenhada para acelerar o seu sucesso."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100">
              <div className="flex items-center mb-4">
                <feature.icon className="h-6 w-6 text-brand-orange mr-3" />
                <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
              </div>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;