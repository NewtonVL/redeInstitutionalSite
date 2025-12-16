import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Missão & Valores', href: '#valores' },
  { label: 'Ecossistema', href: '#ecossistema' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Transparência', href: '#transparencia' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // URLs das Logos - SUBSTITUA AQUI PELOS LINKS OU CAMINHOS DAS SUAS IMAGENS REAIS
  // Recomenda-se usar imagens PNG com fundo transparente
  const logoWhite = "https://placehold.co/180x50/transparent/white?text=R.E.D.E."; // Logo para fundo escuro
  const logoColor = "https://placehold.co/180x50/transparent/F97316?text=R.E.D.E."; // Logo para fundo claro

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = isScrolled 
    ? 'bg-white shadow-md py-4' 
    : 'bg-transparent py-6';

  const textClass = isScrolled ? 'text-gray-900' : 'text-white';
  
  // Override for mobile menu opening: force white background
  const finalNavClass = isOpen ? 'bg-white shadow-md py-4' : navClass;
  const finalTextClass = isOpen ? 'text-gray-900' : textClass;
  
  // Logic to switch logo based on background
  // If menu is open (mobile) OR scrolled -> use Color Logo
  // Otherwise -> use White Logo
  const currentLogo = (isOpen || isScrolled) ? logoColor : logoWhite;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${finalNavClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="#" className="flex items-center gap-2 group">
              <img 
                src={currentLogo} 
                alt="R.E.D.E. Logo" 
                className="h-10 w-auto object-contain transition-all duration-300" 
              />
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-medium hover:text-brand-orange transition-colors ${finalTextClass}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://seja.redeafiliados.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2 rounded-md text-sm font-bold bg-brand-orange text-white hover:bg-brand-darkOrange transition-colors`}
            >
              Acessar
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md ${finalTextClass} hover:text-brand-orange focus:outline-none`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 top-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-gray-700 hover:text-brand-orange hover:bg-gray-50 rounded-md"
              >
                {item.label}
              </a>
            ))}
             <a
                href="https://seja.redeafiliados.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-3 py-4 mt-4 text-base font-bold bg-brand-orange text-white rounded-md"
              >
                Acessar Portal
              </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;