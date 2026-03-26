import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { DemoDonations, DemoChurches } from '../../lib/demoStore';
import { Send, Smartphone, Landmark, Info } from 'lucide-react';

interface MemberDonationFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const MemberDonationForm: React.FC<MemberDonationFormProps> = ({ onSuccess, onCancel }) => {
  const { profile } = useAuth();
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'tithe' | 'offering' | 'donation'>('tithe');
  const [loading, setLoading] = useState(false);
  const [church, setChurch] = useState<any>(null);

  useEffect(() => {
    const churches = DemoChurches.getAll();
    setChurch(churches[0]); // Assume first church for demo
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    
    setLoading(true);
    const val = parseFloat(amount);

    // 1. Save pending donation to system
    DemoDonations.submit({
      church_id: church?.id || 'demo-church-id',
      member_id: profile?.id || 'unknown',
      member_name: profile?.full_name || 'Membro Anônimo',
      amount: val,
      type: type
    });

    // 2. Prepare WhatsApp message
    const message = `Olá! Acabei de realizar um(a) ${type === 'tithe' ? 'Dízimo' : 'Oferta'} no valor de Kz ${val.toLocaleString()} via aplicativo. Segue o comprovativo em anexo. %0A%0ANome: ${profile?.full_name}`;
    const whatsappUrl = `https://wa.me/${church?.whatsapp_number?.replace(/\+/g, '')}?text=${message}`;

    // 3. Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    setLoading(false);
    onSuccess();
  };

  return (
    <div className="space-y-8">
      <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 flex items-start gap-4">
         <Info className="text-primary shrink-0" size={20} />
         <div className="space-y-1">
            <h4 className="text-sm font-bold text-white">Como funciona?</h4>
            <p className="text-[11px] text-on-surface-variant leading-relaxed">
               Insira o valor abaixo, realize a transferência para os dados da igreja e clique em enviar. Você será redirecionado para o WhatsApp para enviar o comprovativo. Um administrador irá validar sua doação em seguida.
            </p>
         </div>
      </div>

      <div className="bg-surface-container-high/50 p-6 rounded-3xl border border-white/5 space-y-4">
         <div className="flex items-center gap-3 text-secondary mb-2">
            <Landmark size={20} />
            <h4 className="text-[10px] font-black uppercase tracking-widest">Contas da Igreja</h4>
         </div>
         <p className="text-sm font-bold text-white bg-white/5 p-4 rounded-2xl border border-white/5">
            {church?.donation_info || 'Dados bancários não configurados.'}
         </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2 block ml-1">Valor (Kz)</label>
            <input
              type="number"
              required
              placeholder="0.00"
              className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white text-2xl font-black focus:ring-2 focus:ring-primary outline-none"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div>
             <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2 block ml-1">Tipo</label>
             <select
               className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white font-bold h-[68px] focus:ring-2 focus:ring-primary outline-none appearance-none"
               value={type}
               onChange={(e) => setType(e.target.value as any)}
             >
               <option value="tithe">Dízimo</option>
               <option value="offering">Oferta</option>
               <option value="donation">Doação Especial</option>
             </select>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-white/5 text-white font-black py-5 rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest text-xs"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading || !amount}
            className="flex-[2] bg-primary text-on-primary font-black py-5 rounded-2xl hover:bg-primary/90 transition-all shadow-2xl shadow-primary/20 disabled:opacity-50 flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
          >
            {loading ? 'Processando...' : (
              <>
                 Enviar e Abrir WhatsApp
                 <Smartphone size={18} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
