import React, { useState, useRef } from 'react';
import { SAAS_PLANS } from '../constants';
import { Check, ShieldCheck, Zap, Star, ChevronRight, Send, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { DemoChurchRequests } from '../lib/demoStore';

export const Plans: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    churchName: '',
    adminName: '',
    email: '',
    phone: '',
    message: ''
  });

  const selectedPlan = SAAS_PLANS.find(p => p.id === selectedPlanId);

  const handleSelectPlan = (id: string) => {
    setSelectedPlanId(id);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // SaaS Owner's WhatsApp
    const whatsappNumber = '244936964366';
    const message = `Olá! Acabei de solicitar o plano *${selectedPlan?.name}* para a igreja *${formData.churchName}*.
Responsável: ${formData.adminName}
Email: ${formData.email}
Telefone: ${formData.phone}
${formData.message ? `Mensagem: ${formData.message}` : ''}

Aguardando ativação no sistema!`;

    // 1. Save request to system (for SaaS Owner approval in /admin)
    DemoChurchRequests.add({
       church_name: formData.churchName,
       admin_name: formData.adminName,
       email: formData.email,
       phone: formData.phone,
       plan_type: selectedPlanId || 'small'
    });

    // 2. Open WhatsApp (Signaling the owner)
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    setSuccess(true);
    setLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-surface">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-6 bg-surface-container-low p-12 rounded-[3rem] border border-primary/20 shadow-2xl"
        >
          <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={40} />
          </div>
          <h2 className="text-3xl font-black text-white">Solicitação Enviada!</h2>
          <p className="text-on-surface-variant leading-relaxed">
            Recebemos o interesse da <span className="text-white font-bold">{formData.churchName}</span>. 
            Acabamos de notificar o administrador via WhatsApp. Em breve você receberá seu link de ativação exclusivo.
          </p>
          <button 
            onClick={() => navigate('/login')}
            className="w-full py-4 bg-primary text-on-primary font-bold rounded-2xl hover:bg-primary/90 transition-all font-black uppercase tracking-widest text-xs"
          >
            Voltar para Login
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-32">
       {/* Header */}
       <div className="text-center space-y-4 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full font-bold text-[10px] uppercase tracking-widest border border-primary/20"
          >
             <Star size={14} /> My Church Community SaaS
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black text-white leading-tight tracking-tighter"
          >
             Escolha seu plano e <br /><span className="text-primary italic">expanda sua missão.</span>
          </motion.h1>
       </div>

       {/* Plans Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative items-stretch">
          {SAAS_PLANS.map((plan, index) => (
             <motion.div 
               key={plan.id}
               onClick={() => handleSelectPlan(plan.id)}
               className={`group bg-surface-container-low rounded-[3rem] p-8 border cursor-pointer flex flex-col transition-all hover:-translate-y-2 hover:shadow-2xl relative overflow-hidden ${
                 selectedPlanId === plan.id ? 'border-primary ring-2 ring-primary/20 bg-surface-container-high' : 'border-white/5 opacity-80 hover:opacity-100'
               }`}
             >
                <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-20 -mr-16 -mt-16 bg-${plan.color}`} />
                <div className="space-y-6 relative z-10 flex-1 flex flex-col">
                   <div className="space-y-1">
                      <div className={`text-${plan.color} font-black text-[10px] uppercase tracking-widest flex items-center gap-2`}>
                         {plan.name}
                      </div>
                      <h3 className="text-3xl font-bold text-white tracking-tight">{plan.id === 'small' ? 'Básico' : plan.id === 'medium' ? 'Profissional' : 'Elite'}</h3>
                   </div>
                   <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-white">{plan.price}</span>
                      <span className="text-on-surface-variant text-xs font-medium">{plan.period}</span>
                   </div>
                   <p className="text-sm text-on-surface-variant leading-relaxed">
                      {plan.description}
                   </p>
                   <div className="space-y-3 pt-4 flex-1">
                      {plan.features.map(f => (
                         <div key={f} className="flex items-center gap-3 text-sm font-medium text-white/90">
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 bg-${plan.color}/10 text-${plan.color}`}>
                               <Check size={12} />
                            </div>
                            {f}
                         </div>
                      ))}
                   </div>
                   <button className={`w-full py-5 mt-6 rounded-[1.8rem] font-bold transition-all flex items-center justify-center gap-2 ${
                      selectedPlanId === plan.id ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'bg-white/5 text-white border border-white/10 group-hover:bg-white/10'
                   }`}>
                      {selectedPlanId === plan.id ? 'Selecionado' : 'Escolher este'} <ChevronRight size={18} />
                   </button>
                </div>
             </motion.div>
          ))}
       </div>

       {/* Request Form Section */}
       <AnimatePresence>
         {selectedPlanId && (
           <motion.div 
             ref={formRef}
             initial={{ opacity: 0, height: 0, y: 50 }}
             animate={{ opacity: 1, height: 'auto', y: 0 }}
             exit={{ opacity: 0, height: 0 }}
             className="mt-24 max-w-4xl mx-auto overflow-hidden"
           >
              <div className="bg-surface-container-low p-1 rounded-[3rem] border border-primary/20 shadow-2xl">
                 <div className="bg-surface-container-high/50 p-10 lg:p-14 rounded-[2.8rem] grid grid-cols-1 lg:grid-cols-5 gap-12">
                    <div className="lg:col-span-2 space-y-6">
                       <h2 className="text-3xl font-black text-white tracking-tighter">Solicitar Acesso</h2>
                       <p className="text-on-surface-variant text-sm leading-relaxed">
                          Ao solicitar, o administrador do sistema receberá um sinal no WhatsApp para aprovar sua conta.
                       </p>
                       <div className="flex items-center gap-4 text-xs font-bold text-white uppercase tracking-widest bg-white/5 p-4 rounded-3xl border border-white/5">
                          <AlertCircle size={20} className="text-primary" />
                          Aprovação via Magic Link
                       </div>
                    </div>

                    <form onSubmit={handleSubmitRequest} className="lg:col-span-3 space-y-6">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                             <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-1">Nome da Igreja</label>
                             <input type="text" required className="w-full bg-surface-container-low border border-white/5 rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary outline-none" value={formData.churchName} onChange={e => setFormData({...formData, churchName: e.target.value})} />
                          </div>
                          <div className="space-y-1">
                             <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-1">Seu Nome (Pastor/Admin)</label>
                             <input type="text" required className="w-full bg-surface-container-low border border-white/5 rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary outline-none" value={formData.adminName} onChange={e => setFormData({...formData, adminName: e.target.value})} />
                          </div>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                             <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-1">Email</label>
                             <input type="email" required className="w-full bg-surface-container-low border border-white/5 rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary outline-none" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                          </div>
                          <div className="space-y-1">
                             <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-1">Telefone / WhatsApp</label>
                             <input type="tel" required className="w-full bg-surface-container-low border border-white/5 rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary outline-none" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                          </div>
                       </div>
                       <button type="submit" disabled={loading} className="w-full bg-primary text-on-primary font-black py-5 rounded-2xl transition-all shadow-2xl shadow-primary/20 flex items-center justify-center gap-3">
                          {loading ? 'Sinalizando Administrador...' : <><Send size={18} /> Solicitar e Notificar via WhatsApp</>}
                       </button>
                    </form>
                 </div>
              </div>
           </motion.div>
         )}
       </AnimatePresence>
    </div>
  );
};
