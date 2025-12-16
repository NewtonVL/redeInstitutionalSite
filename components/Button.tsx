import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'white';
  className?: string;
  href?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  href = "https://seja.redeafiliados.com.br",
  fullWidth = false
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 border text-base font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-orange";
  
  const variants = {
    primary: "border-transparent text-white bg-brand-orange hover:bg-brand-darkOrange shadow-sm",
    outline: "border-brand-orange text-brand-orange bg-transparent hover:bg-orange-50",
    white: "border-transparent text-brand-black bg-white hover:bg-gray-100 shadow-sm"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
    >
      {children}
      <ArrowRight className="ml-2 -mr-1 h-5 w-5" aria-hidden="true" />
    </a>
  );
};

export default Button;