import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Home, Users, Plus, MapPin, Calendar, Trash2 } from 'lucide-react';
import { Modal } from '../components/Modal';
import { DemoCells } from '../lib/demoStore';

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true';

export const Cells: React.FC = () => {
  const { profile } = useAuth();
  const [cells, setCells] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', address: '', meeting_day: '' });
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  useEffect(() => { fetchCells(); }, [profile]);

  const fetchCells = () => {
    setLoading(true);
    if (DEMO_MODE) {
      setCells(DemoCells.getAll());
      setLoading(false);
      return;
    }
    supabase.from('cells').select('*, leader:profiles(full_name)').eq('church_id', profile?.church_id)
      .then(({ data }) => { if (data) setCells(data); setLoading(false); });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (DEMO_MODE) {
      const cells = DemoCells.getAll();
      const newCell = { id: `${Date.now()}`, church_id: 'demo-church-id', ...form };
      cells.push(newCell);
      localStorage.setItem('demo_cells', JSON.stringify(cells));
      setForm({ name: '', address: '', meeting_day: '' });
      setIsModalOpen(false);
      fetchCells();
      showToast('Célula criada com sucesso!');
      return;
    }
    const { error } = await supabase.from('cells').insert({ ...form, church_id: profile?.church_id });
    if (!error) { setForm({ name: '', address: '', meeting_day: '' }); setIsModalOpen(false); fetchCells(); }
  };

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Remover célula "${name}"?`)) return;
    if (DEMO_MODE) {
      DemoCells.delete(id);
      setCells(DemoCells.getAll());
      showToast(`"${name}" removida.`);
      return;
    }
    supabase.from('cells').delete().eq('id', id).then(() => fetchCells());
  };

  const DAYS = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado', 'Domingo'];

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24 pb-32 space-y-8">
      {toast && (
        <div className="fixed top-20 right-6 z-50 bg-surface-container-high border border-white/10 text-white text-sm px-5 py-3 rounded-xl shadow-lg">
          ✅ {toast}
        </div>
      )}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-bold text-white">Células</h2>
          <p className="text-on-surface-variant">Grupos pequenos e discipulado. <span className="text-secondary font-bold">{cells.length} grupos</span></p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-secondary text-on-secondary font-bold py-3 px-6 rounded-xl flex items-center gap-2 shadow-lg shadow-secondary/20 transition-transform active:scale-95"
        >
          <Plus size={20} />
          Nova Célula
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nova Célula">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">Nome da Célula</label>
            <input
              type="text"
              required
              placeholder="Ex: Célula Alpha"
              className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-primary outline-none"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">Endereço</label>
            <input
              type="text"
              placeholder="Ex: Rua A, 100 – Luanda"
              className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-primary outline-none"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>
          <div>
            <label className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">Dia de Reunião</label>
            <select
              className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-primary outline-none appearance-none"
              value={form.meeting_day}
              onChange={(e) => setForm({ ...form, meeting_day: e.target.value })}
            >
              <option value="">Selecione o dia...</option>
              {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-surface-container-highest text-white font-bold py-3 rounded-xl hover:bg-surface-bright transition-all">Cancelar</button>
            <button type="submit" className="flex-1 bg-secondary text-on-secondary font-bold py-3 rounded-xl hover:bg-secondary/90 transition-all">Criar Célula</button>
          </div>
        </form>
      </Modal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-10 text-on-surface-variant">Carregando...</div>
        ) : cells.length === 0 ? (
          <div className="col-span-full text-center py-16 text-on-surface-variant bg-surface-container-low rounded-2xl border border-white/5">
            <Home size={48} className="mx-auto mb-4 opacity-30" />
            <p className="font-bold text-white">Nenhuma célula cadastrada.</p>
          </div>
        ) : cells.map((cell) => (
          <div key={cell.id} className="bg-surface-container-low p-6 rounded-2xl border border-white/5 hover:border-secondary/20 transition-all group relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-secondary/5 rounded-full blur-2xl group-hover:bg-secondary/10 transition-all" />
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="p-3 bg-secondary/10 rounded-xl text-secondary">
                <Home size={24} />
              </div>
              <button
                onClick={() => handleDelete(cell.id, cell.name)}
                className="p-2 text-error/50 hover:text-error hover:bg-error/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                title="Remover célula"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 relative z-10">{cell.name}</h3>
            <div className="space-y-2 relative z-10">
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <Users size={14} />
                <span>Líder: {cell.leader?.full_name || 'Não definido'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <MapPin size={14} />
                <span>{cell.address || 'Endereço não informado'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <Calendar size={14} />
                <span>{cell.meeting_day || 'Dia a definir'}</span>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-white/5 flex justify-between items-center relative z-10">
              <span className="text-[10px] text-secondary font-black uppercase tracking-widest">Ativa</span>
              <span className="text-[10px] text-on-surface-variant bg-surface-container-high px-2 py-1 rounded">Grupos Pequenos</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
