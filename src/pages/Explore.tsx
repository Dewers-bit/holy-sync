import React, { useEffect, useState } from 'react';
import { Search, Users, ShieldCheck, MapPin, Filter, X, Share2, UserPlus, Sparkles } from 'lucide-react';
import { DemoMembers, DemoMember } from '../lib/demoStore';
import { useAuth } from '../contexts/AuthContext';

export const Explore: React.FC = () => {
  const { profile } = useAuth();
  const [members, setMembers] = useState<DemoMember[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<DemoMember[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDept, setActiveDept] = useState('Todos');
  const [activeStatus, setActiveStatus] = useState('Todos');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  useEffect(() => {
    const all = DemoMembers.getAll();
    setMembers(all);
    setFilteredMembers(all);
  }, []);

  useEffect(() => {
    let result = members;

    if (searchTerm) {
      result = result.filter(m => 
        m.full_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        m.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (activeDept !== 'Todos') {
      // In demo mode, we just mock departments for some members
      result = result.filter((_, i) => i % 2 === 0); 
    }

    if (activeStatus !== 'Todos') {
      result = result.filter(m => m.status === activeStatus);
    }

    setFilteredMembers(result);
  }, [searchTerm, activeDept, activeStatus, members]);

  const handleShareInvite = () => {
     const url = `${window.location.origin}/register?church_id=${profile?.church_id}&role=member`;
     navigator.clipboard.writeText(url);
     showToast('Link de convite copiado para a área de transferência! 🚀');
  };

  return (
    <div className="max-w-xl mx-auto px-5 pt-24 pb-40 space-y-10">
      
      {toast && (
         <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] bg-primary/20 backdrop-blur-xl border border-primary/20 text-white text-[10px] font-black uppercase tracking-widest px-8 py-5 rounded-[2rem] shadow-2xl animate-in zoom-in slide-in-from-top-4">
            ✨ {toast}
         </div>
      )}

      {/* Header & Search */}
      <section className="space-y-6">
        <div className="space-y-2">
           <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Comunidade Global</h2>
           <h3 className="text-4xl font-black text-white tracking-tighter leading-none">Explorar <span className="text-primary italic">Membros.</span></h3>
        </div>
        
        <div className="relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={22} />
          <input 
            type="text" 
            placeholder="Procurar irmãos pelo nome..."
            className="w-full bg-surface-container-low border border-white/5 rounded-[2rem] py-5 pl-14 pr-6 text-white placeholder:text-on-surface-variant/40 focus:ring-2 focus:ring-primary/40 transition-all outline-none shadow-xl"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="absolute right-5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-white">
               <X size={18} />
            </button>
          )}
        </div>
      </section>

      {/* Filters (Interactive) */}
      <section className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
             <Filter size={14} className="text-primary" />
             <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-black">Departamentos</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
            {['Todos', 'Louvor', 'Mídia', 'Infantil', 'Intercessão'].map((dept) => (
              <button 
                key={dept}
                onClick={() => setActiveDept(dept)}
                className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${activeDept === dept ? 'bg-primary text-on-primary border-primary shadow-lg shadow-primary/20' : 'bg-white/5 text-on-surface-variant border-white/5 hover:bg-white/10'}`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-1">
             <Sparkles size={14} className="text-secondary" />
             <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-black">Status Bíblico</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
            {['Todos', 'Novo Convertido', 'Batizado', 'Obreiro', 'Líder'].map((status) => (
              <button 
                key={status}
                onClick={() => setActiveStatus(status)}
                className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${activeStatus === status ? 'bg-secondary text-on-secondary border-secondary shadow-lg shadow-secondary/20' : 'bg-white/5 text-on-surface-variant border-white/5 hover:bg-white/10'}`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Member Grid (Refined) */}
      <section className="space-y-6">
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant px-2">{filteredMembers.length} Irmãos encontrados</h4>
        <div className="grid grid-cols-1 gap-4">
          {filteredMembers.map((member) => (
            <div key={member.id} className="bg-surface-container-low p-6 rounded-[2.5rem] border border-white/5 flex items-center gap-5 group hover:bg-white/[0.01] transition-all shadow-xl">
               <div className="w-16 h-16 rounded-[1.8rem] bg-gradient-to-tr from-primary/20 to-primary/5 flex items-center justify-center text-2xl font-black text-primary border border-primary/20 shadow-inner group-hover:scale-105 transition-transform">
                  {member.full_name.charAt(0)}
               </div>
               <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                     <span className="text-lg font-black text-white tracking-tight">{member.full_name}</span>
                     {member.is_verified && <ShieldCheck size={16} className="text-primary" />}
                  </div>
                  <div className="flex flex-wrap gap-2">
                     <span className="text-[9px] font-black uppercase tracking-widest bg-primary/10 text-primary px-2.5 py-1 rounded-lg border border-primary/10">
                        {member.role === 'admin' ? 'Liderança' : 'Membro'}
                     </span>
                     <span className="text-[9px] font-black uppercase tracking-widest bg-secondary/10 text-secondary px-2.5 py-1 rounded-lg border border-secondary/10">
                        {member.status}
                     </span>
                  </div>
               </div>
               <button className="p-4 text-on-surface-variant/20 group-hover:text-primary transition-all"><Share2 size={20} /></button>
            </div>
          ))}
        </div>
      </section>

      {/* Expansion Banner (Pillar 2 integration) */}
      {filteredMembers.length === 0 && (
         <div className="text-center py-20 space-y-4">
             <Users size={48} className="mx-auto text-on-surface-variant opacity-20" />
             <p className="text-on-surface-variant font-bold uppercase tracking-widest text-[10px]">Nenhum irmão encontrado com esses filtros</p>
         </div>
      )}

      <div className="p-10 rounded-[4rem] bg-gradient-to-br from-primary/5 to-transparent border border-primary/10 text-center space-y-8 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform"><UserPlus size={80} className="text-primary" /></div>
        <div className="space-y-3 relative z-10">
           <h3 className="text-3xl font-black text-white tracking-tight">Expandir o Reino</h3>
           <p className="text-xs text-on-surface-variant leading-relaxed max-w-xs mx-auto">Convide novos membros para se juntarem à nossa plataforma digital hoje.</p>
        </div>
        <button 
          onClick={handleShareInvite}
          className="bg-primary text-on-primary px-10 py-5 rounded-[2rem] font-black shadow-2xl shadow-primary/20 hover:bg-primary/90 active:scale-95 transition-all text-[10px] uppercase tracking-widest relative z-10"
        >
          Copiar Link de Convite
        </button>
      </div>
    </div>
  );
};
