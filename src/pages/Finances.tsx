import React, { useEffect, useState } from 'react';
import { supabase, isDemoMode as DEMO_MODE } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { PlusCircle, Wallet, ArrowUpCircle, ArrowDownCircle, Search, Trash2, Calendar, FileText, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Modal } from '../components/Modal';
import { AddFinanceForm } from '../components/forms/AddFinanceForm';
import { DemoFinances, DemoDonations, DemoDonationSubmission } from '../lib/demoStore';

export const Finances: React.FC = () => {
  const { profile } = useAuth();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [pendingDonations, setPendingDonations] = useState<DemoDonationSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [summary, setSummary] = useState({ totalIn: 0, totalOut: 0 });
  const [toast, setToast] = useState<string | null>(null);

  const isAdmin = profile?.role === 'admin' || profile?.role === 'super_admin';

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3500); };

  useEffect(() => { fetchAll(); }, [profile]);

  const fetchAll = async () => {
    setLoading(true);
    let data;
    if (DEMO_MODE) {
      data = DemoFinances.getAll();
      setPendingDonations(DemoDonations.getAll().filter(d => d.status === 'pending'));
    } else {
      const { data: res } = await supabase.from('finances').select('*').eq('church_id', profile?.church_id).order('date', { ascending: false });
      data = res || [];
    }

    setTransactions(data);
    const inVal = data.filter(t => t.type !== 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    const outVal = data.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    setSummary({ totalIn: inVal, totalOut: outVal });
    setLoading(false);
  };

  const handleApprove = (id: string, name: string) => {
    if (DEMO_MODE) {
      DemoDonations.updateStatus(id, 'approved');
      showToast(`Doação de ${name} aprovada com sucesso!`);
      fetchAll();
    }
  };

  const handleReject = (id: string) => {
    if (DEMO_MODE) {
      DemoDonations.updateStatus(id, 'rejected');
      fetchAll();
    }
  };

  const handleDelete = (id: string) => {
    if (!confirm('Remover registro permanente?')) return;
    if (DEMO_MODE) {
      DemoFinances.delete(id);
      fetchAll();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24 pb-32 space-y-10">
      {toast && (
        <div className="fixed top-20 right-6 z-50 bg-primary/20 backdrop-blur-xl border border-primary/20 text-white text-xs font-black uppercase tracking-widest px-6 py-4 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-4">
          ✨ {toast}
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border border-secondary/20">
            Saúde Financeira
          </div>
          <h2 className="text-5xl font-bold tracking-tighter text-white">Finanças</h2>
          <p className="text-on-surface-variant max-w-sm">Acompanhamento transparente das entradas e saídas do ministério.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-secondary text-on-secondary font-black py-4 px-8 rounded-2xl flex items-center gap-3 shadow-2xl shadow-secondary/20 transition-transform active:scale-95"
        >
          <PlusCircle size={20} />
          Novo Registro
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Financeiro">
        <AddFinanceForm
          onSuccess={() => { setIsModalOpen(false); fetchAll(); showToast('Transação registrada!'); }}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-white/5 shadow-xl">
          <div className="flex justify-between items-start mb-4">
             <div className="p-4 bg-secondary/10 text-secondary rounded-2xl"><Wallet size={24} /></div>
             <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Balanço Atual</div>
          </div>
          <div className="text-3xl font-bold text-white tracking-tighter">Kz {(summary.totalIn - summary.totalOut).toLocaleString()}</div>
        </div>
        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-white/5 shadow-xl">
          <div className="flex justify-between items-start mb-4">
             <div className="p-4 bg-primary/10 text-primary rounded-2xl"><ArrowUpCircle size={24} /></div>
             <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Total Entradas</div>
          </div>
          <div className="text-3xl font-bold text-white tracking-tighter">Kz {summary.totalIn.toLocaleString()}</div>
        </div>
        <div className="bg-surface-container-low p-8 rounded-[2.5rem] border border-white/5 shadow-xl border-l-error/20 border-l-2">
          <div className="flex justify-between items-start mb-4">
             <div className="p-4 bg-error/10 text-error rounded-2xl"><ArrowDownCircle size={24} /></div>
             <div className="text-[10px] font-black uppercase tracking-widest opacity-40">Total Saídas</div>
          </div>
          <div className="text-3xl font-bold text-white tracking-tighter">Kz {summary.totalOut.toLocaleString()}</div>
        </div>
      </div>

      {/* Approval Section for Admins */}
      {isAdmin && pendingDonations.length > 0 && (
        <div className="bg-primary/5 p-8 rounded-[3rem] border border-primary/20 space-y-6">
           <div className="flex items-center gap-3">
              <Clock size={20} className="text-primary" />
              <h3 className="text-xl font-bold text-white tracking-tight">Dízimos e Ofertas para Aprovar ({pendingDonations.length})</h3>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pendingDonations.map(d => (
                <div key={d.id} className="bg-surface-container-low p-6 rounded-3xl border border-white/5 flex flex-col justify-between">
                   <div className="space-y-1 mb-4">
                      <div className="text-sm font-bold text-white">{d.member_name}</div>
                      <div className="text-2xl font-black text-primary italic">Kz {d.amount.toLocaleString()}</div>
                      <div className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-1.5 pt-1">
                         <span className="bg-primary/10 text-primary px-2 py-0.5 rounded">{d.type === 'tithe' ? 'Dízimo' : 'Oferta'}</span>
                         • {new Date(d.created_at).toLocaleDateString()}
                      </div>
                   </div>
                   <div className="flex gap-2">
                      <button 
                        onClick={() => handleApprove(d.id, d.member_name)}
                        className="flex-1 bg-primary text-on-primary font-bold py-2 rounded-xl text-xs hover:scale-105 transition-transform"
                      >
                         Aprovar
                      </button>
                      <button 
                         onClick={() => handleReject(d.id)}
                         className="px-4 bg-white/5 text-error hover:bg-error/10 py-2 rounded-xl transition-all"
                      >
                         <XCircle size={16} />
                      </button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {/* Transactions History */}
      <div className="bg-surface-container-low rounded-[3rem] border border-white/5 shadow-2xl overflow-hidden p-8 space-y-8">
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
           <div className="flex items-center gap-3">
             <FileText size={20} className="text-primary" />
             <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant">Fluxo de Caixa</h4>
           </div>
           <div className="relative w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40" size={16} />
              <input 
                placeholder="Filtrar..."
                className="w-full bg-white/[0.03] border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:ring-1 focus:ring-primary"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
           </div>
        </div>

        <div className="divide-y divide-white/5">
          {transactions.map(t => (
            <div key={t.id} className="flex items-center justify-between py-6 group">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${t.type === 'expense' ? 'bg-error/10 text-error' : 'bg-primary/10 text-primary'}`}>
                  {t.type === 'expense' ? <ArrowDownCircle size={20} /> : <ArrowUpCircle size={20} />}
                </div>
                <div>
                  <div className="font-bold text-white text-lg tracking-tight">{t.description}</div>
                  <div className="text-[9px] font-black uppercase tracking-[0.15em] text-on-surface-variant opacity-60">
                    {t.type} • {new Date(t.date).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className={`text-xl font-black italic ${t.type === 'expense' ? 'text-error' : 'text-primary'}`}>
                  {t.type === 'expense' ? '-' : '+'} Kz {t.amount.toLocaleString()}
                </div>
                <button onClick={() => handleDelete(t.id)} className="p-2 opacity-0 group-hover:opacity-100 text-error/30 hover:text-error transition-all">
                   <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
