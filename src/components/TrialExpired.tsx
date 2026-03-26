import React from 'react';
import { ShieldAlert, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const TrialExpired: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-error/10 border border-error/20 p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6 mb-10">
      <div className="w-16 h-16 bg-error/20 rounded-full flex items-center justify-center shrink-0">
        <ShieldAlert size={32} className="text-error" />
      </div>
      <div className="flex-1 text-center md:text-left space-y-1">
        <h4 className="text-xl font-bold text-white">Sua licença expirou!</h4>
        <p className="text-on-surface-variant text-sm">
          Seu período de teste de 7 dias chegou ao fim. Para continuar gerenciando sua igreja e acessando todos os recursos, ative seu plano agora.
        </p>
      </div>
      <button 
        onClick={() => navigate('/plans')}
        className="bg-white text-surface font-bold py-3 px-8 rounded-xl flex items-center gap-2 hover:bg-white/90 transition-all shadow-xl"
      >
        <CreditCard size={20} />
        Ver Planos
      </button>
    </div>
  );
};
