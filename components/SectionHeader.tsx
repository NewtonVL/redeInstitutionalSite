import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: 'left' | 'center';
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  subtitle, 
  light = false,
  align = 'center'
}) => {
  const textColor = light ? 'text-white' : 'text-brand-black';
  const subTextColor = light ? 'text-gray-300' : 'text-gray-600';
  const barColor = light ? 'bg-brand-orange' : 'bg-brand-orange';
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center';

  return (
    <div className={`flex flex-col ${alignClass} mb-12`}>
      <h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${textColor} mb-4`}>
        {title}
      </h2>
      <div className={`h-1.5 w-20 ${barColor} rounded-full mb-6`}></div>
      {subtitle && (
        <p className={`text-lg md:text-xl max-w-3xl ${subTextColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;