import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Building2, ShieldAlert, CheckCircle2, XCircle, Plus, Search, Globe, Fingerprint, Activity, TrendingUp, Filter, Copy, Send, Check, Lock, Unlock, Calendar, Clock, Edit3 } from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { DemoChurches, DemoChurchRequests, DemoChurchRequest, DemoStore, DemoChurch } from '../lib/demoStore';
import { Link } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { AddChurchForm } from '../components/forms/AddChurchForm';

export const SuperAdmin: React.FC = () => {
  const { profile } = useAuth();
  const [churches, setChurches] = useState<DemoChurch[]>([]);
  const [requests, setRequests] = useState<DemoChurchRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isDemo = import.meta.env.VITE_DEMO_MODE === 'true';

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3500); };

  useEffect(() => {
    if (profile?.role === 'super_admin') {
      fetchData();
    }
  }, [profile]);

  const fetchData = async () => {
    setLoading(true);
    if (isDemo) {
      setChurches(DemoChurches.getAll());
      setRequests(DemoChurchRequests.getAll().filter(r => r.status === 'pending'));
      setLoading(false);
      return;
    }
    const { data } = await supabase.from('churches').select('*').order('created_at', { ascending: false });
    if (data) setChurches(data as any);
    setLoading(false);
  };

  const handleApproveRequest = (id: string) => {
    if (isDemo) {
      DemoChurchRequests.updateStatus(id, 'approved');
      showToast('Igreja aprovada por 3 meses!');
      fetchData();
    }
  };

  const toggleChurchStatus = (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'blocked' : 'active';
    if (isDemo) { 
      DemoChurches.update(id, { subscription_status: newStatus }); 
      showToast(`Igreja ${newStatus === 'active' ? 'Ativada' : 'Bloqueada'} com sucesso!`);
      fetchData(); 
      return; 
    }
  };

  const updatePlan = (id: string, plan_type: string) => {
    if (isDemo) {
       DemoChurches.update(id, { plan_type });
       showToast(`Plano atualizado para ${plan_type.toUpperCase()}`);
       fetchData();
    }
  };

  const copyMagicLink = (churchId: string) => {
     const url = `${window.location.origin}/register?church_id=${churchId}&role=admin`;
     navigator.clipboard.writeText(url);
     setCopiedId(churchId);
     showToast('Magic Link do Administrador copiado!');
     setTimeout(() => setCopiedId(null), 2000);
  };

  const getDaysRemaining = (expiryDate: string) => {
     const diffTime = new Date(expiryDate).getTime() - new Date().getTime();
     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
     return diffDays;
  };

  const filteredChurches = churches.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));

  if (profile?.role !== 'super_admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <ShieldAlert size={64} className="text-error mx-auto animate-bounce" />
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Área Restrita</h2>
          <Link to="/dashboard" className="inline-block bg-primary text-on-primary px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-primary/30">Voltar à Segurança</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-32 space-y-12">
      {toast && (
        <div className="fixed top-20 right-6 z-50 bg-primary/20 backdrop-blur-xl border border-primary/20 text-white text-[10px] font-black uppercase tracking-widest px-6 py-4 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-right-4">
          ✨ {toast}
        </div>
      )}

      {/* Hero SaaS Panel */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-white/5 pb-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.4em] px-6 py-2.5 rounded-full border border-primary/20">
            <Globe size={14} className="animate-spin-slow" /> SaaS Command Center v2.0
          </div>
          <h1 className="text-6xl lg:text-8xl font-black tracking-tighter text-white leading-none">Super <span className="text-primary">Admin.</span></h1>
        </div>
        <div className="flex gap-4">
           <button 
             onClick={() => setIsAddModalOpen(true)}
             className="bg-primary text-on-primary px-10 py-5 rounded-[2rem] font-black shadow-2xl shadow-primary/20 flex items-center gap-3 active:scale-95 text-xs uppercase tracking-[0.1em]"
           >
             <Plus size={20} /> Providenciar Igreja
           </button>
        </div>
      </div>

      {/* Pending Approval Section */}
      {requests.length > 0 && (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in slide-in-from-top-10 duration-700">
            {requests.map(req => (
               <div key={req.id} className="bg-primary/5 border border-primary/20 p-8 rounded-[3rem] space-y-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10"><Activity size={60} className="text-primary rotate-12" /></div>
                  <div className="space-y-1">
                     <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{req.plan_type} • Aguardando Aprovação</span>
                     <h3 className="text-2xl font-bold text-white tracking-tight">{req.church_name}</h3>
                  </div>
                  <div className="flex gap-3">
                     <button onClick={() => handleApproveRequest(req.id)} className="flex-1 bg-primary text-on-primary font-black py-4 rounded-2xl text-[10px] uppercase tracking-widest">Ativar 3 Meses</button>
                     <button className="p-4 bg-white/5 text-error rounded-2xl hover:bg-error/20"><XCircle size={18}/></button>
                  </div>
               </div>
            ))}
         </div>
      )}

      {/* Management Grid */}
      <div className="bg-surface-container-low rounded-[4rem] border border-white/5 p-10 space-y-10 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
           <h3 className="text-2xl font-black text-white tracking-tighter flex items-center gap-4">
              <Building2 size={32} className="text-secondary" />
              Ecossistema de Igrejas
           </h3>
           <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/40" size={18} />
              <input placeholder="Procurar igreja..." className="bg-white/5 border border-white/5 rounded-[1.5rem] py-4 pl-14 pr-6 text-sm w-full md:w-80 outline-none focus:ring-2 focus:ring-primary/40 transition-all" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
           </div>
        </div>

        <div className="overflow-x-auto rounded-[2.5rem] border border-white/5">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.25em] bg-white/[0.04]">
                <th className="px-10 py-7">Igreja & ID</th>
                <th className="px-10 py-7">Plano Recorrência</th>
                <th className="px-10 py-7">Expiração (3 meses)</th>
                <th className="px-10 py-7">Status Acesso</th>
                <th className="px-10 py-7 text-right">Controles Global</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-white/[0.01]">
              {filteredChurches.map((church) => {
                const daysLeft = getDaysRemaining(church.trial_end_date);
                const isExpired = daysLeft <= 0;
                const status = church.subscription_status;

                return (
                  <tr key={church.id} className="hover:bg-primary/[0.03] transition-all group">
                    <td className="px-10 py-9">
                      <div className="font-black text-white text-xl tracking-tighter">{church.name}</div>
                      <div className="text-[10px] font-mono opacity-30 mt-1 uppercase">SLUG: {church.slug}</div>
                    </td>
                    <td className="px-10 py-9">
                       <select 
                         className="bg-surface-container-high border border-white/10 text-[10px] font-black uppercase text-secondary px-4 py-2 rounded-xl outline-none cursor-pointer hover:bg-white/10"
                         value={church.plan_type}
                         onChange={(e) => updatePlan(church.id, e.target.value)}
                       >
                          <option value="small">Small (Alpha)</option>
                          <option value="medium">Medium (Beta)</option>
                          <option value="large">Large (Enterprise)</option>
                       </select>
                    </td>
                    <td className="px-10 py-9">
                       <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border ${isExpired ? 'bg-error/10 text-error border-error/20' : 'bg-secondary/10 text-secondary border-secondary/20'}`}>
                          {isExpired ? <Clock size={14}/> : <Calendar size={14}/>}
                          {isExpired ? 'Expirado' : `${daysLeft} dias restantes`}
                       </div>
                    </td>
                    <td className="px-10 py-9">
                       <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${status === 'active' && !isExpired ? 'bg-secondary' : 'bg-error'} animate-pulse shadow-lg ${status === 'active' ? 'shadow-secondary/20' : 'shadow-error/20'}`} />
                          <span className={`text-[10px] font-black uppercase tracking-widest ${status === 'active' ? 'text-secondary' : 'text-error'}`}>
                             {status === 'active' ? 'Acesso Livre' : 'Bloqueado'}
                          </span>
                       </div>
                    </td>
                    <td className="px-10 py-9 text-right">
                       <div className="flex justify-end gap-3">
                          <button 
                            onClick={() => copyMagicLink(church.id)}
                            className="p-3 bg-white/5 text-white/40 hover:text-primary transition-all rounded-xl"
                            title="Magic Link Admin"
                          >
                            {copiedId === church.id ? <Check size={20} className="text-secondary" /> : <Copy size={20} />}
                          </button>
                          
                          <button 
                            onClick={() => toggleChurchStatus(church.id, status)}
                            className={`p-3 rounded-xl transition-all ${status === 'active' ? 'bg-error/5 text-error hover:bg-error/20' : 'bg-secondary/5 text-secondary hover:bg-secondary/20'}`}
                            title={status === 'active' ? 'Bloquear Acesso' : 'Ativar Acesso'}
                          >
                             {status === 'active' ? <Lock size={20} /> : <Unlock size={20} />}
                          </button>
                       </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
