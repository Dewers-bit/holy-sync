import React, { useEffect, useState } from 'react';
import { supabase, isDemoMode as DEMO_MODE } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { ClipboardList, Calendar, Users, Plus, Trash2, Clock, MapPin, Search } from 'lucide-react';
import { Modal } from '../components/Modal';
import { DemoEvents, DemoSchedules, DemoMembers, DemoSchedule } from '../lib/demoStore';

export const Schedules: React.FC = () => {
  const { profile } = useAuth();
  const [events, setEvents] = useState<any[]>([]);
  const [schedules, setSchedules] = useState<DemoSchedule[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string>('');
  const [scheduleData, setScheduleData] = useState({ member_id: '', role: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  useEffect(() => { fetchData(); }, [profile]);

  const fetchData = async () => {
    setLoading(true);
    if (DEMO_MODE) {
      setEvents(DemoEvents.getAll());
      setSchedules(DemoSchedules.getAll());
      setMembers(DemoMembers.getAll());
    } else {
      // Real Supabase calls
      const { data: evs } = await supabase.from('events').select('*').eq('church_id', profile?.church_id).order('start_time');
      const { data: mems } = await supabase.from('members').select('*').eq('church_id', profile?.church_id);
      // schedules might need a table, fallback for now
      if (evs) setEvents(evs);
      if (mems) setMembers(mems);
      // Real schedules fetch would go here
    }
    setLoading(false);
  };

  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEventId || !scheduleData.member_id) return;

    const member = members.find(m => m.id === scheduleData.member_id);
    if (DEMO_MODE) {
      DemoSchedules.add({ 
        ...scheduleData, 
        event_id: selectedEventId,
        member: { full_name: member?.full_name || 'Desconhecido' }
      });
      fetchData();
      setIsModalOpen(false);
      setScheduleData({ member_id: '', role: '' });
      showToast('Escala salva com sucesso!');
    }
  };

  const handleDelete = (id: string) => {
    if (!confirm('Remover membro desta escala?')) return;
    if (DEMO_MODE) {
      DemoSchedules.delete(id);
      fetchData();
    }
  };

  const upcomingEvents = events.filter(e => new Date(e.start_time) >= new Date());

  return (
    <div className="max-w-7xl mx-auto px-6 pt-24 pb-32 space-y-10">
      {toast && (
        <div className="fixed top-20 right-6 z-50 bg-surface-container-high border border-white/10 text-white text-sm px-5 py-3 rounded-2xl shadow-xl animate-bounce">
          ✨ {toast}
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border border-primary/20">
            Gestão de Equipes
          </div>
          <h2 className="text-5xl font-bold tracking-tighter text-white">Escalas</h2>
          <p className="text-on-surface-variant max-w-sm">Organize quem servirá em cada evento da igreja.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-on-primary font-black py-4 px-8 rounded-2xl flex items-center gap-3 shadow-2xl shadow-primary/20 transition-transform active:scale-95"
        >
          <Plus size={20} />
          Nova Escala
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nova Escala">
        <form onSubmit={handleAddSchedule} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-primary uppercase tracking-widest block ml-1">Vincular a Evento</label>
            <select
              required
              className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-primary outline-none appearance-none font-bold"
              value={selectedEventId}
              onChange={e => setSelectedEventId(e.target.value)}
            >
              <option value="">Escolha o evento...</option>
              {upcomingEvents.map(e => (
                <option key={e.id} value={e.id}>{e.title} - {new Date(e.start_time).toLocaleDateString()}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-primary uppercase tracking-widest block ml-1">Membro</label>
              <select
                required
                className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-primary outline-none appearance-none font-bold"
                value={scheduleData.member_id}
                onChange={e => setScheduleData({...scheduleData, member_id: e.target.value})}
              >
                <option value="">Selecione...</option>
                {members.map(m => (
                  <option key={m.id} value={m.id}>{m.full_name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-primary uppercase tracking-widest block ml-1">Função</label>
              <input
                required
                placeholder="Ex: Mídia, Som, Louvor..."
                className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-primary outline-none font-bold"
                value={scheduleData.role}
                onChange={e => setScheduleData({...scheduleData, role: e.target.value})}
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-primary text-on-primary font-black py-5 rounded-2xl mt-4 shadow-xl shadow-primary/20 uppercase tracking-widest text-xs">
            Confirmar Escala
          </button>
        </form>
      </Modal>

      <div className="grid grid-cols-1 gap-10">
        {loading ? (
            <div className="text-center py-20 text-on-surface-variant font-black uppercase tracking-[0.3em] animate-pulse italic">Sincronizando Escalas...</div>
        ) : upcomingEvents.length === 0 ? (
            <div className="text-center py-32 bg-surface-container-low rounded-[3rem] border border-white/5 shadow-2xl space-y-4">
               <ClipboardList size={64} className="mx-auto text-primary opacity-20" />
               <p className="text-2xl font-bold text-white tracking-tight">Sem eventos próximos</p>
               <p className="text-sm text-on-surface-variant/60 font-medium">Cadastre um evento na Agenda primeiro.</p>
            </div>
        ) : upcomingEvents.map(event => {
          const eventSchedules = schedules.filter(s => s.event_id === event.id);
          return (
            <div key={event.id} className="bg-surface-container-low rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[300px] hover:bg-white/[0.01] transition-all group">
               {/* Event Card Info */}
               <div className="w-full md:w-1/3 bg-white/[0.02] p-10 border-r border-white/5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-primary mb-4 bg-primary/10 w-fit px-4 py-1.5 rounded-full border border-primary/20">
                       <Calendar size={14} /> Atividade
                    </div>
                    <h3 className="text-3xl font-bold text-white tracking-tighter mb-4">{event.title}</h3>
                    <div className="space-y-3">
                       <p className="flex items-center gap-3 text-sm text-on-surface-variant font-medium">
                          <Clock size={16} className="text-primary" /> 
                          {new Date(event.start_time).toLocaleString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).replace(/^\w/, (c) => c.toUpperCase())}
                       </p>
                       <p className="flex items-center gap-3 text-sm text-on-surface-variant font-medium">
                          <MapPin size={16} className="text-primary" /> {event.location || 'Salão Principal'}
                       </p>
                    </div>
                  </div>
                  <div className="pt-10 flex items-center gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                     <Users size={16} className="text-primary" />
                     <span className="text-[10px] font-black uppercase tracking-widest">{eventSchedules.length} Pessoas Escaladas</span>
                  </div>
               </div>

               {/* Schedules List */}
               <div className="flex-1 p-10 space-y-6">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                     <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant">Equipe Designada</h4>
                     <button onClick={() => { setSelectedEventId(event.id); setIsModalOpen(true); }} className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline">+ Adicionar</button>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full overflow-y-auto max-h-[300px] scrollbar-hide pr-2">
                     {eventSchedules.length === 0 ? (
                        <div className="col-span-full py-16 text-center border-2 border-dashed border-white/5 rounded-[2rem] opacity-30">
                           <p className="text-[10px] font-black uppercase tracking-[0.2em]">Nenhum voluntário escalado</p>
                        </div>
                     ) : eventSchedules.map(s => (
                        <div key={s.id} className="bg-surface-container-high/40 p-5 rounded-2xl border border-white/5 flex items-center justify-between group/row hover:bg-primary/[0.03] transition-all">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-surface-container-highest border border-white/5 flex items-center justify-center font-black text-primary text-xl">
                                 {s.member?.full_name?.charAt(0)}
                              </div>
                              <div>
                                 <div className="text-sm font-bold text-white tracking-tight">{s.member?.full_name}</div>
                                 <div className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">{s.role}</div>
                              </div>
                           </div>
                           <button onClick={() => handleDelete(s.id)} className="p-2 opacity-0 group-hover/row:opacity-100 text-error/30 hover:text-error transition-all bg-error/5 rounded-lg">
                              <Trash2 size={16} />
                           </button>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
