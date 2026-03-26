import React, { useEffect, useState } from 'react';
import { supabase, isDemoMode as DEMO_MODE } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { UserPlus, Search, Filter, MoreVertical, ShieldCheck, Mail, Phone, Trash2 } from 'lucide-react';
import { Modal } from '../components/Modal';
import { AddMemberForm } from '../components/forms/AddMemberForm';
import { DemoMembers, type DemoMember } from '../lib/demoStore';

export const Members: React.FC = () => {
  const { profile } = useAuth();
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  useEffect(() => {
    fetchMembers();
  }, [profile]);

  const fetchMembers = async () => {
    setLoading(true);
    if (DEMO_MODE) {
      setMembers(DemoMembers.getAll());
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .eq('church_id', profile?.church_id)
      .order('full_name');
    if (error) console.error('Error fetching members:', error);
    else setMembers(data || []);
    setLoading(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Remover ${name}?`)) return;
    if (DEMO_MODE) {
      DemoMembers.delete(id);
      setMembers(DemoMembers.getAll());
      showToast(`${name} removido com sucesso.`);
      return;
    }
    supabase.from('members').delete().eq('id', id).then(() => fetchMembers());
  };

  const filteredMembers = members.filter(m =>
    m.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24 pb-32 space-y-8">
      {toastMsg && (
        <div className="fixed top-20 right-6 z-50 bg-surface-container-high border border-white/10 text-white text-sm px-5 py-3 rounded-xl shadow-lg animate-pulse">
          ✅ {toastMsg}
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-white text-balance">Membros</h2>
          <p className="text-on-surface-variant leading-relaxed">Gestão da comunidade e controle de membros. <span className="text-primary font-bold">{members.length} total</span></p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-on-primary font-black py-4 px-8 rounded-2xl flex items-center gap-3 shadow-2xl shadow-primary/20 transition-transform active:scale-95"
        >
          <UserPlus size={20} />
          Adicionar Membro
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Novo Membro">
        <AddMemberForm
          onSuccess={() => {
            setIsModalOpen(false);
            fetchMembers();
            showToast('Membro adicionado com sucesso!');
          }}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-60" size={20} />
          <input
            type="text"
            placeholder="Buscar por nome ou email..."
            className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 pl-14 pr-4 text-white focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-on-surface-variant/30 font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => setSearchTerm('')}
          className="bg-surface-container-low text-white px-8 py-4 rounded-2xl flex items-center gap-3 border border-white/5 hover:bg-white/5 transition-all active:scale-95 font-bold"
        >
          <Filter size={20} />
          Limpar
        </button>
      </div>

      <div className="bg-surface-container-low rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-8 py-6 text-[10px] font-black text-primary uppercase tracking-[0.2em]">Membro</th>
                <th className="px-8 py-6 text-[10px] font-black text-primary uppercase tracking-[0.2em]">Contato</th>
                <th className="px-8 py-6 text-[10px] font-black text-primary uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-6 text-[10px] font-black text-primary uppercase tracking-[0.2em]">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr><td colSpan={4} className="px-8 py-14 text-center text-on-surface-variant font-medium">Carregando membros...</td></tr>
              ) : filteredMembers.length === 0 ? (
                <tr><td colSpan={4} className="px-8 py-14 text-center text-on-surface-variant font-medium">Nenhum membro encontrado.</td></tr>
              ) : filteredMembers.map((member) => (
                <tr key={member.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-xl border border-primary/20">
                        {member.full_name?.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-white text-lg flex items-center gap-2 tracking-tight">
                          {member.full_name}
                          {member.is_verified && <ShieldCheck size={16} className="text-secondary" />}
                        </div>
                        <div className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest bg-white/5 inline-block px-2 py-0.5 rounded mt-1">Líder</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-xs text-on-surface-variant/80 font-medium">
                        <Mail size={14} className="text-primary opacity-50" /> {member.email || 'N/A'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-on-surface-variant/80 font-medium">
                        <Phone size={14} className="text-primary opacity-50" /> {member.phone || 'N/A'}
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-[10px] font-black uppercase bg-secondary/10 text-secondary px-3 py-1.5 rounded-full border border-secondary/20 tracking-widest">
                      {member.status || 'Ativo'}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDelete(member.id, member.full_name)}
                        className="p-3 bg-error/5 hover:bg-error/20 rounded-xl text-error transition-all opacity-40 group-hover:opacity-100"
                        title="Remover"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
