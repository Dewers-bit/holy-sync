import React, { useState } from 'react';
import { Building2, Globe, Smartphone, ShieldCheck, Zap } from 'lucide-react';
import { DemoChurches } from '../../lib/demoStore';

interface AddChurchFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const AddChurchForm: React.FC<AddChurchFormProps> = ({ onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    plan_type: 'small',
    whatsapp_number: '',
    donation_info: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Manual provisioning - Sets to 3 months (90 days) by default as requested
    DemoChurches.add({
      ...formData,
      subscription_status: 'active',
      trial_end_date: new Date(Date.now() + 90 * 86400000).toISOString(),
      created_at: new Date().toISOString(),
    });

    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1200);
  };

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 flex items-center gap-4 mb-6">
         <div className="w-12 h-12 bg-primary/20 text-primary rounded-2xl flex items-center justify-center shrink-0">
            <Zap size={24} />
         </div>
         <p className="text-[10px] font-black text-primary uppercase tracking-widest leading-relaxed">
            Provisionamento manual ativará uma licença de <span className="text-white">90 dias (3 meses)</span> para esta nova igreja.
         </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest pl-1">Nome da Instituição / Igreja</label>
          <div className="relative">
             <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40" size={18} />
             <input
               required
               className="w-full bg-surface-container-high border border-white/5 rounded-2xl py-5 pl-12 pr-5 text-white focus:ring-2 focus:ring-primary outline-none font-bold"
               placeholder="Ex: Igreja Central da Paz"
               value={formData.name}
               onChange={(e) => {
                 const name = e.target.value;
                 setFormData({ ...formData, name, slug: generateSlug(name) });
               }}
             />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest pl-1">Slug (Link Amigável)</label>
            <div className="relative">
               <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40" size={18} />
               <input
                 required
                 className="w-full bg-surface-container-high border border-white/5 rounded-2xl py-5 pl-12 pr-5 text-white focus:ring-2 focus:ring-primary outline-none font-mono text-xs"
                 placeholder="igreja-central-paz"
                 value={formData.slug}
                 onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
               />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest pl-1">WhatsApp de Contato</label>
            <div className="relative">
               <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40" size={18} />
               <input
                 className="w-full bg-surface-container-high border border-white/5 rounded-2xl py-5 pl-12 pr-5 text-white focus:ring-2 focus:ring-primary outline-none font-bold"
                 placeholder="+244..."
                 value={formData.whatsapp_number}
                 onChange={(e) => setFormData({ ...formData, whatsapp_number: e.target.value })}
               />
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest pl-1">Tipo de Plano</label>
          <select
            className="w-full bg-surface-container-high border border-white/10 rounded-2xl py-5 px-5 text-white font-bold h-[65px] focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer"
            value={formData.plan_type}
            onChange={(e) => setFormData({ ...formData, plan_type: e.target.value })}
          >
            <option value="small">Plano Small (Até 100 Membros)</option>
            <option value="medium">Plano Medium (Até 500 Membros)</option>
            <option value="large">Plano Large (Escala Ilimitada)</option>
          </select>
        </div>
      </div>

      <div className="flex gap-4 pt-6">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-white/5 text-on-surface-variant font-black py-5 rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest text-[10px]"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading || !formData.name}
          className="flex-[2] bg-primary text-on-primary font-black py-5 rounded-2xl shadow-2xl shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-[10px]"
        >
          {loading ? 'Inicializando Núcleo...' : (
            <>
               Providenciar Acesso
               <ShieldCheck size={20} />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
