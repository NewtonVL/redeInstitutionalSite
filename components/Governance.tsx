import React from 'react';
import { FileText, Lock, Scale } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Governance: React.FC = () => {
  return (
    <section id="transparencia" className="py-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeader 
          title="Governança e Transparência" 
          subtitle="Acreditamos que a confiança é a moeda mais valiosa do mercado digital."
        />

        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg mt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="p-4 bg-blue-50 text-blue-600 rounded-full mb-4">
                <FileText className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Clareza Contratual</h4>
              <p className="text-sm text-gray-600">Termos de uso e políticas de afiliação claros, sem letras miúdas ou pegadinhas.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-4 bg-green-50 text-green-600 rounded-full mb-4">
                <Scale className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Compliance</h4>
              <p className="text-sm text-gray-600">Seguimos rigorosamente as normas de publicidade e direito do consumidor.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="p-4 bg-purple-50 text-purple-600 rounded-full mb-4">
                <Lock className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Proteção de Dados</h4>
              <p className="text-sm text-gray-600">Respeito total à LGPD e segurança das informações de parceiros e clientes.</p>
            </div>
          </div>
          
          <div className="mt-10 pt-10 border-t border-gray-100">
            <p className="text-gray-500 italic text-sm">
              "Na R.E.D.E., não prometemos dinheiro fácil. Prometemos trabalho sério, estrutura profissional e pagamento justo por resultados gerados."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Governance;