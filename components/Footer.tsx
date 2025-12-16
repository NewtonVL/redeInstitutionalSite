import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  // URL da Logo Branca - SUBSTITUA AQUI PELO LINK DA SUA IMAGEM
  const logoWhite = "https://placehold.co/180x50/transparent/white?text=R.E.D.E.";

  return (
    <footer className="bg-brand-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
               <img 
                src={logoWhite} 
                alt="R.E.D.E. Logo" 
                className="h-10 w-auto object-contain" 
              />
            </div>
            <p className="text-gray-400 text-sm">
              Rede de Empreendedores Digitais Estratégicos. Construindo o futuro do mercado de afiliação com profissionalismo.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Institucional</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#sobre" className="hover:text-brand-orange transition-colors">Sobre Nós</a></li>
              <li><a href="#valores" className="hover:text-brand-orange transition-colors">Missão e Valores</a></li>
              <li><a href="#transparencia" className="hover:text-brand-orange transition-colors">Compliance</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Links Úteis</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="https://seja.redeafiliados.com.br" className="hover:text-brand-orange transition-colors">Portal do Afiliado</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Política de Privacidade</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contato</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Mail className="h-5 w-5" /></a>
            </div>
            <p className="text-gray-500 text-xs">
              contato@redeafiliados.com.br
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} R.E.D.E. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;