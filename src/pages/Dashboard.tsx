import React, { useState, useEffect } from 'react';
import { PlusCircle, UserPlus, HeartHandshake, Clock, Calendar, MapPin, Layout, Home as HomeIcon, Settings, Smartphone, Landmark, CheckCircle, Timer, Copy, Send, Check } from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { METRICS, ACTIVITIES } from '../constants';
import { useAuth } from '../contexts/AuthContext';
import { TrialExpired } from '../components/TrialExpired';
import { Modal } from '../components/Modal';
import { AddPostForm } from '../components/forms/AddPostForm';
import { AddMemberForm } from '../components/forms/AddMemberForm';
import { AddFinanceForm } from '../components/forms/AddFinanceForm';
import { MemberDonationForm } from '../components/forms/MemberDonationForm';
import { Link } from 'react-router-dom';
import { isDemoMode as DEMO_MODE } from '../lib/supabase';
import { DemoMembers, DemoFinances, DemoChurches, DemoDonations, DemoDonationSubmission } from '../lib/demoStore';

export const Dashboard: React.FC = () => {
  const { profile } = useAuth();
  const [metrics, setMetrics] = useState<any[]>(METRICS);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [myDonations, setMyDonations] = useState<DemoDonationSubmission[]>([]);
  const [hasCopiedLink, setHasCopiedLink] = useState(false);

  const [churchInfo, setChurchInfo] = useState({ whatsapp_number: '', donation_info: '' });

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3500); };
  const isExpired = profile?.church?.subscription_status === 'trial' && new Date(profile.church.trial_end_date) < new Date();
  const isAdmin = profile?.role === 'admin' || profile?.role === 'super_admin';
  const isMember = profile?.role === 'member';

  useEffect(() => {
    if (DEMO_MODE) {
      if (isAdmin) {
        const members = DemoMembers.getAll();
        const finances = DemoFinances.getAll();
        const monthStart = new Date(); monthStart.setDate(1);
        const totalIn = finances.filter(f => f.type !== 'expense' && new Date(f.date) >= monthStart).reduce((acc, curr) => acc + curr.amount, 0);
        
        setMetrics([
          { label: 'TOTAL MEMBROS', value: members.length.toLocaleString(), icon: 'Users', color: 'primary' },
          { label: 'ENTRADAS (MÊS)', value: `Kz ${totalIn.toLocaleString()}`, icon: 'DollarSign', color: 'secondary' },
          { label: 'PRESENÇA', value: '92%', icon: 'Church', color: 'tertiary' },
          { label: 'CRESCIMENTO', value: '12%', icon: 'Zap', color: 'error' },
        ]);

        const ch = DemoChurches.getAll()[0];
        if (ch) setChurchInfo({ whatsapp_number: ch.whatsapp_number || '', donation_info: ch.donation_info || '' });
      }

      if (isMember) {
        setMyDonations(DemoDonations.getAll().filter(d => d.member_id === profile?.id).slice(0, 5));
      }
    }
  }, [profile, isAdmin, isMember]);

  const copyMemberLink = () => {
     const url = `${window.location.origin}/register?church_id=${profile?.church_id}&role=member`;
     navigator.clipboard.writeText(url);
     setHasCopiedLink(true);
     showToast('Link de cadastro para membros copiado!');
     setTimeout(() => setHasCopiedLink(null), 3000);
  };

  const handleUpdateChurch = () => {
    if (DEMO_MODE) {
      const ch = DemoChurches.getAll()[0];
      DemoChurches.update(ch.id, churchInfo);
      setIsSettingsModalOpen(false);
      showToast('Dados da igreja atualizados!');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24 pb-32 space-y-10">
      {toast && (
        <div className="fixed top-20 right-6 z-50 bg-primary/20 backdrop-blur-xl border border-primary/20 text-white text-[10px] font-black uppercase tracking-widest px-6 py-4 rounded-2xl shadow-2xl animate-in fade-in">
          🚀 {toast}
        </div>
      )}

      {isExpired && <TrialExpired />}

      {/* Modals Mapping */}
      <Modal isOpen={isPostModalOpen} onClose={() => setIsPostModalOpen(false)} title="Nova Publicação">
        <AddPostForm onSuccess={() => { setIsPostModalOpen(false); showToast('Publicação criada!'); }} onCancel={() => setIsPostModalOpen(false)} />
      </Modal>
      <Modal isOpen={isMemberModalOpen} onClose={() => setIsMemberModalOpen(false)} title="Novo Membro">
        <AddMemberForm onSuccess={() => { setIsMemberModalOpen(false); showToast('Membro cadastrado!'); }} onCancel={() => setIsMemberModalOpen(false)} />
      </Modal>
      <Modal isOpen={isDonationModalOpen} onClose={() => setIsDonationModalOpen(false)} title={isAdmin ? "Registrar Entrada" : "Meu Dízimo / Oferta"}>
        {isAdmin ? (
          <AddFinanceForm onSuccess={() => { setIsDonationModalOpen(false); showToast('Salvo!'); }} onCancel={() => setIsDonationModalOpen(false)} />
        ) : (
          <MemberDonationForm onSuccess={() => { setIsDonationModalOpen(false); showToast('Comprovativo enviado via WhatsApp!'); setTimeout(() => { if (DEMO_MODE) setMyDonations(DemoDonations.getAll().filter(d => d.member_id === profile?.id).slice(0, 5)); }, 500); }} onCancel={() => setIsDonationModalOpen(false)} />
        )}
      </Modal>
      <Modal isOpen={isSettingsModalOpen} onClose={() => setIsSettingsModalOpen(false)} title="Ajustes da Igreja">
         <div className="space-y-6">
            <div className="space-y-2">
               <label className="text-[10px] font-black text-primary uppercase tracking-widest block ml-1">WhatsApp de Comprovativos</label>
               <input className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white font-bold" value={churchInfo.whatsapp_number} onChange={e => setChurchInfo({...churchInfo, whatsapp_number: e.target.value})} />
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-black text-primary uppercase tracking-widest block ml-1">Dados Bancários / IBAN</label>
               <textarea className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white font-bold min-h-[100px]" value={churchInfo.donation_info} onChange={e => setChurchInfo({...churchInfo, donation_info: e.target.value})} />
            </div>
            <button onClick={handleUpdateChurch} className="w-full bg-primary text-on-primary font-black py-5 rounded-2xl">Salvar Informações</button>
         </div>
      </Modal>

      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-white/5 pb-10">
        <div className="lg:col-span-8 space-y-4">
          <h2 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-tight text-white text-balance">
            {isAdmin ? 'Gestão' : 'Fé &'} <span className="text-primary italic">{(profile as any)?.full_name?.split(' ')[0]}</span>
          </h2>
          <p className="text-on-surface-variant max-w-lg text-lg">
             {isAdmin ? 'Controle central da sua igreja. Monitore membros, finanças e dízimos.' : 'Siga as atividades da sua igreja e gerencie suas dízimos e ofertas com facilidade.'}
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap gap-4">
          {isAdmin && (
            <button onClick={() => setIsSettingsModalOpen(true)} className="bg-white/5 text-white p-5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all font-black" title="Configurações"><Settings size={28} /></button>
          )}
          <button
            onClick={() => setIsDonationModalOpen(true)}
            className="flex-1 bg-gradient-to-tr from-secondary to-secondary/80 text-on-secondary font-black py-6 rounded-[2rem] flex items-center justify-center gap-3 shadow-2xl shadow-secondary/20 uppercase tracking-widest text-xs"
          >
            <HeartHandshake size={24} />
            {isAdmin ? "Entrada" : "Dizimar"}
          </button>
        </div>
      </section>

      {/* Member Invitations - Only for Admins */}
      {isAdmin && (
         <section className="bg-white/[0.02] border border-white/5 p-8 rounded-[3rem] animate-in fade-in slide-in-from-top-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
               <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                     <UserPlus size={20} className="text-primary" />
                     Expansão da Comunidade
                  </h3>
                  <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Gere um link e envie no grupo da igreja para novos membros se cadastrarem sozinhos.</p>
               </div>
               <button 
                  onClick={copyMemberLink}
                  className={`px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center gap-3 transition-all ${
                     hasCopiedLink ? 'bg-secondary text-on-secondary' : 'bg-primary/20 text-primary border border-primary/20 hover:bg-primary/30'
                  }`}
               >
                  {hasCopiedLink ? <Check size={18} /> : <Copy size={18} />}
                  {hasCopiedLink ? 'Link de Membro Copiado!' : 'Copiar Link de Cadastro de Membro'}
               </button>
            </div>
         </section>
      )}

      {/* Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
         <div className="lg:col-span-2 space-y-10">
            {isAdmin && (
               <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {metrics.slice(0, 2).map((m, i) => <MetricCard key={i} {...m} />)}
               </section>
            )}

            {isMember && (
               <section className="bg-surface-container-low p-8 rounded-[3rem] border border-white/5 shadow-2xl space-y-6">
                  <div className="flex items-center justify-between">
                     <h3 className="text-2xl font-bold text-white tracking-tight">Meus Dízimos & Ofertas</h3>
                     <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-full ${myDonations.some(d => d.status === 'pending') ? 'bg-primary/10 text-primary animate-pulse' : 'bg-secondary/10 text-secondary'}`}>
                        {myDonations.some(d => d.status === 'pending') ? 'Processando' : 'Em Dia'}
                     </span>
                  </div>
                  <div className="space-y-4">
                     {myDonations.map(d => (
                        <div key={d.id} className="flex items-center justify-between p-6 bg-white/[0.03] rounded-3xl border border-white/5">
                           <div className="flex items-center gap-5">
                              <div className={`p-4 rounded-2xl ${d.status === 'approved' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                                 {d.status === 'approved' ? <CheckCircle size={22} /> : <Timer size={22} className="animate-pulse" />}
                              </div>
                              <div className="space-y-1">
                                 <div className="font-black text-white text-lg tracking-tight">Kz {d.amount.toLocaleString()}</div>
                                 <div className="text-[10px] font-black uppercase tracking-widest opacity-40">{d.type === 'tithe' ? 'Dízimo' : 'Oferta'} • {new Date(d.created_at).toLocaleDateString()}</div>
                              </div>
                           </div>
                           <div className={`text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border ${d.status === 'approved' ? 'text-secondary border-secondary/20 bg-secondary/5' : 'text-primary border-primary/20 bg-primary/5'}`}>
                              {d.status === 'approved' ? 'Confirmado' : 'Validando'}
                           </div>
                        </div>
                     ))}
                  </div>
               </section>
            )}

            <section className="space-y-6">
               <h3 className="text-2xl font-bold text-white tracking-tight">Publicações Oficiais</h3>
               <div className="space-y-4">
                  {ACTIVITIES.slice(0, 3).map(a => (
                    <div key={a.id} className="bg-surface-container-low p-6 rounded-[2.5rem] border border-white/5 flex gap-6 hover:bg-white/[0.01] transition-all group">
                       <img src={a.user.imageUrl} className="w-16 h-16 rounded-2xl object-cover shrink-0 grayscale group-hover:grayscale-0 transition-all" alt="" />
                       <div className="flex-1 space-y-1">
                          <p className="text-sm text-white font-medium leading-relaxed">
                            <span className="text-primary font-black uppercase tracking-tighter">{a.user.name}</span> {a.action} <span className="text-secondary font-bold">{a.target}</span>
                          </p>
                          <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest opacity-40">{a.timestamp} • {a.location}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </section>
         </div>

         <div className="space-y-8">
            <section className="bg-surface-container-low p-8 rounded-[3rem] border border-white/5 shadow-2xl space-y-4">
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Próximo Evento</h4>
               <div className="bg-white/5 p-6 rounded-3xl space-y-4">
                  <div className="text-xl font-bold text-white tracking-tight leading-tight">Reunião de Líderes</div>
                  <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">
                     <Calendar size={14} /> Segunda, 20h00
                  </div>
               </div>
            </section>
            
            <section className="bg-gradient-to-br from-primary/10 to-transparent p-10 rounded-[4rem] border border-primary/10 space-y-6">
                <div className="w-12 h-12 bg-primary text-on-primary rounded-2xl flex items-center justify-center font-black">!</div>
                <h4 className="text-2xl font-bold text-white tracking-tighter">Missão do Mês</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">Arrecadação para cestas básicas da comunidade local.</p>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-[40%]" />
                </div>
            </section>
         </div>
      </div>
    </div>
  );
};
