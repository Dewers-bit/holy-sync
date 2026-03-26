import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, Plus, Filter, Users, CheckCircle2, Share2, Timer, Sparkles, UserCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Modal } from '../components/Modal';
import { AddEventForm } from '../components/forms/AddEventForm';
import { supabase, isDemoMode as DEMO_MODE } from '../lib/supabase';
import { DemoEvents, DemoEvent } from '../lib/demoStore';

export const Events: React.FC = () => {
  const { profile } = useAuth();
  const [events, setEvents] = useState<DemoEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confirmedEvents, setConfirmedEvents] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);

  const isAdmin = profile?.role === 'admin' || profile?.role === 'pastor';

  useEffect(() => {
    fetchEvents();
  }, [profile]);

  const fetchEvents = async () => {
    setLoading(true);
    if (DEMO_MODE) {
      setEvents(DemoEvents.getAll());
      setLoading(false);
      return;
    }
    // Real fetching logic
    setLoading(false);
  };

  const handleConfirmPresence = (id: string) => {
     if (confirmedEvents.has(id)) return;
     if (DEMO_MODE) {
        DemoEvents.confirmAttendance(id);
        setEvents(DemoEvents.getAll());
        setConfirmedEvents(prev => new Set([...prev, id]));
        showToast('Presença confirmada! Nos vemos lá! 🙏');
     }
  };

  const showToast = (msg: string) => {
     setToast(msg);
     setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="max-w-xl mx-auto px-5 pt-20 pb-40 space-y-10">
      
      {/* Toast Notification */}
      {toast && (
         <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] bg-secondary/20 backdrop-blur-xl border border-secondary/20 text-white text-[10px] font-black uppercase tracking-widest px-8 py-5 rounded-[2rem] shadow-2xl animate-in zoom-in slide-in-from-top-4">
            ✨ {toast}
         </div>
      )}

      {/* Header Section */}
      <div className="flex flex-col gap-6 border-b border-white/5 pb-10">
        <div className="space-y-2">
           <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary">Agenda do Reino</h2>
           <h3 className="text-4xl font-black text-white tracking-tighter leading-none">Nossos <span className="text-secondary italic">Encontros.</span></h3>
        </div>
        <div className="flex gap-3">
          {isAdmin && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex-1 bg-secondary text-on-secondary font-black py-5 rounded-[2rem] flex items-center justify-center gap-3 shadow-2xl shadow-secondary/20 transition-all hover:scale-[1.02] active:scale-95 text-[10px] uppercase tracking-widest"
            >
              <Plus size={20} /> Novo Evento
            </button>
          )}
          <button className="px-6 py-5 bg-white/5 border border-white/5 rounded-[2rem] text-white hover:bg-white/10 transition-all">
             <Filter size={20} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-on-surface-variant font-black uppercase tracking-widest text-[10px] animate-pulse">Consultando Calendário Espiritual...</div>
      ) : events.length === 0 ? (
        <div className="bg-surface-container-low p-12 rounded-[4rem] border border-white/5 text-center space-y-6 shadow-2xl">
           <div className="w-20 h-20 bg-white/5 rounded-[2.5rem] flex items-center justify-center mx-auto text-white/20">
              <Calendar size={40} />
           </div>
           <div className="space-y-2">
              <p className="text-white font-bold text-lg">Sem eventos agendados</p>
              <p className="text-xs text-on-surface-variant max-w-[200px] mx-auto leading-relaxed">Fique atento às notificações da sua igreja para novos encontros.</p>
           </div>
        </div>
      ) : (
        <div className="space-y-10">
          {events.map((event) => (
            <article key={event.id} className="group relative bg-surface-container-low rounded-[4rem] border border-white/5 overflow-hidden shadow-2xl transition-all hover:border-secondary/20 hover:bg-white/[0.01]">
              
              {/* Media Section */}
              <div className="aspect-[16/10] relative overflow-hidden p-4 pb-0">
                <div className="w-full h-full relative group-hover:scale-[1.02] transition-transform duration-700">
                  {event.image_url ? (
                    <img src={event.image_url} alt="" className="w-full h-full object-cover rounded-[3rem] shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-1000" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-tr from-secondary/20 to-secondary/5 flex items-center justify-center rounded-[3rem] text-secondary">
                      <Sparkles size={48} />
                    </div>
                  )}
                  {/* Badge Confirmados */}
                  <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-xl px-5 py-3 rounded-full border border-white/10 text-[9px] font-black uppercase tracking-widest text-white shadow-2xl">
                     <Users size={14} className="text-secondary" />
                     {event.confirmations_count || 0} confirmados
                  </div>
                </div>
              </div>

              {/* Data Section */}
              <div className="p-10 pt-6 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                     <div className="space-y-1">
                        <div className="flex items-center gap-3 text-secondary font-black uppercase text-[10px] tracking-[0.2em]">
                           <Timer size={14} /> 
                           Próximo Encontro
                        </div>
                        <h4 className="text-3xl font-black text-white tracking-tighter leading-tight">{event.title}</h4>
                     </div>
                     <button className="p-4 bg-white/5 rounded-2xl text-white/40 hover:text-white hover:bg-white/10 transition-all"><Share2 size={18} /></button>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed font-medium">{event.description || 'Um momento especial de comunhão e crescimento espiritual preparado pela igreja para você.'}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-5 rounded-[2rem] border border-white/5 flex items-center gap-4 group/item">
                     <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center group-hover/item:scale-110 transition-all"><Clock size={16} /></div>
                     <div className="space-y-0.5">
                        <div className="text-[10px] font-black uppercase text-on-surface-variant">Horário</div>
                        <div className="text-xs font-bold text-white uppercase">{new Date(event.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}h</div>
                     </div>
                  </div>
                  <div className="bg-white/5 p-5 rounded-[2rem] border border-white/5 flex items-center gap-4 group/item">
                     <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center group-hover/item:scale-110 transition-all"><MapPin size={16} /></div>
                     <div className="space-y-0.5">
                        <div className="text-[10px] font-black uppercase text-on-surface-variant">Onde</div>
                        <div className="text-xs font-bold text-white uppercase truncate max-w-[70px]">{event.location}</div>
                     </div>
                  </div>
                </div>

                {/* Confirm Action (Pillar 3) */}
                <button
                   onClick={() => handleConfirmPresence(event.id)}
                   disabled={confirmedEvents.has(event.id)}
                   className={`w-full py-5 rounded-[2rem] font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 transition-all ${
                      confirmedEvents.has(event.id) 
                      ? 'bg-secondary/20 text-secondary border border-secondary/20 cursor-default grayscale opacity-50' 
                      : 'bg-primary text-on-primary shadow-2xl shadow-primary/20 hover:bg-primary/90 active:scale-95'
                   }`}
                >
                   {confirmedEvents.has(event.id) ? (
                      <>
                         <UserCheck size={20} /> 
                         Presença Garantida
                      </>
                   ) : (
                      <>
                         <CheckCircle2 size={20} />
                         Vou Participar
                      </>
                   )}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Agendar Novo Encontro">
        <AddEventForm
          onSuccess={() => { setIsModalOpen(false); fetchEvents(); showToast('Evento registrado na agenda! 📅'); }}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
