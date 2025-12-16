import React from 'react';
import Button from './Button';

const FinalCTA: React.FC = () => {
  return (
    <section className="bg-brand-orange py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Pronto para elevar seu nível de jogo?
        </h2>
        <p className="text-orange-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Junte-se a milhares de empreendedores que escolheram a estratégia e a seriedade como caminho para o sucesso.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button 
            variant="white" 
            className="text-lg px-10 py-4 font-bold"
          >
            Acessar Portal Oficial de Afiliação
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;