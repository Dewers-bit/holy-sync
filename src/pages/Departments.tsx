import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Layout, Users, Plus, MoreVertical, Trash2, Edit3 } from 'lucide-react';
import { Modal } from '../components/Modal';
import { DemoDepartments } from '../lib/demoStore';

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true';

export const Departments: React.FC = () => {
  const { profile } = useAuth();
  const [departments, setDepartments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deptName, setDeptName] = useState('');
  const [deptDesc, setDeptDesc] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  useEffect(() => { fetchDepartments(); }, [profile]);

  const fetchDepartments = () => {
    setLoading(true);
    if (DEMO_MODE) {
      setDepartments(DemoDepartments.getAll());
      setLoading(false);
      return;
    }
    supabase.from('departments').select('*, leader:profiles(full_name)').eq('church_id', profile?.church_id)
      .then(({ data }) => { if (data) setDepartments(data); setLoading(false); });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (DEMO_MODE) {
      DemoDepartments.add(deptName);
      setDeptName('');
      setDeptDesc('');
      setIsModalOpen(false);
      fetchDepartments();
      showToast('Departamento criado!');
      return;
    }
    const { error } = await supabase.from('departments').insert({ name: deptName, description: deptDesc, church_id: profile?.church_id });
    if (!error) { setDeptName(''); setIsModalOpen(false); fetchDepartments(); }
  };

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Deletar departamento "${name}"?`)) return;
    if (DEMO_MODE) {
      DemoDepartments.delete(id);
      setDepartments(DemoDepartments.getAll());
      showToast(`"${name}" removido.`);
      return;
    }
    supabase.from('departments').delete().eq('id', id).then(() => fetchDepartments());
  };

  const DEPT_ICONS = ['🎵', '🎬', '🙏', '🌱', '📚', '⚽', '👨‍👩‍👧', '🌍'];

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24 pb-32 space-y-8">
      {toast && (
        <div className="fixed top-20 right-6 z-50 bg-surface-container-high border border-white/10 text-white text-sm px-5 py-3 rounded-xl shadow-lg">
          ✅ {toast}
        </div>
      )}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-bold text-white">Departamentos</h2>
          <p className="text-on-surface-variant">Ministérios e áreas de atuação da igreja. <span className="text-primary font-bold">{departments.length} ativos</span></p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-on-primary font-bold py-3 px-6 rounded-xl flex items-center gap-2 shadow-lg shadow-primary/20 transition-transform active:scale-95"
        >
          <Plus size={20} />
          Novo Depto
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Novo Departamento">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">Nome do Departamento</label>
            <input
              type="text"
              required
              placeholder="Ex: Louvor & Adoração"
              className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-primary outline-none"
              value={deptName}
              onChange={(e) => setDeptName(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">Descrição (Opcional)</label>
            <textarea
              placeholder="Descrição do ministério..."
              className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-primary outline-none min-h-[80px]"
              value={deptDesc}
              onChange={(e) => setDeptDesc(e.target.value)}
            />
          </div>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-surface-container-highest text-white font-bold py-3 rounded-xl hover:bg-surface-bright transition-all">Cancelar</button>
            <button type="submit" className="flex-1 bg-primary text-on-primary font-bold py-3 rounded-xl hover:bg-primary/90 transition-all">Criar Departamento</button>
          </div>
        </form>
      </Modal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-10 text-on-surface-variant">Carregando...</div>
        ) : departments.length === 0 ? (
          <div className="col-span-full text-center py-16 text-on-surface-variant bg-surface-container-low rounded-2xl border border-white/5">
            <Layout size={48} className="mx-auto mb-4 opacity-30" />
            <p className="font-bold text-white">Nenhum departamento cadastrado.</p>
          </div>
        ) : departments.map((dept, i) => (
          <div key={dept.id} className="bg-surface-container-low p-6 rounded-2xl border border-white/5 hover:border-primary/20 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-primary/10 rounded-xl text-2xl">
                {DEPT_ICONS[i % DEPT_ICONS.length]}
              </div>
              <button
                onClick={() => handleDelete(dept.id, dept.name)}
                className="p-2 text-error/50 hover:text-error hover:bg-error/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                title="Excluir departamento"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{dept.name}</h3>
            {dept.description && <p className="text-xs text-on-surface-variant mb-3">{dept.description}</p>}
            <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-6">
              <Users size={14} />
              <span>Líder: {dept.leader?.full_name || 'Não definido'}</span>
            </div>
            <div className="pt-4 border-t border-white/5 flex justify-between items-center">
              <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">Ativo</span>
              <span className="text-[10px] text-primary font-bold bg-primary/10 px-2 py-1 rounded">Ministério</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
