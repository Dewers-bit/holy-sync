import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Image, FileText, Send } from 'lucide-react';
import { DemoEvents } from '../../lib/demoStore';

interface AddEventFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const AddEventForm: React.FC<AddEventFormProps> = ({ onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    start_time: '',
    location: '',
    image_url: 'https://images.unsplash.com/photo-1510154221590-ff63e90a136f?w=800&q=80', // Default church image
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Manual provisioning of event
    DemoEvents.add({
      ...formData,
      church_id: 'demo-church-id',
      confirmations_count: 0
    });

    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-1">
        <label className="text-[10px] font-black text-secondary uppercase tracking-widest pl-1">Título do Encontro</label>
        <div className="relative">
           <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40" size={18} />
           <input
             required
             className="w-full bg-surface-container-high border border-white/5 rounded-2xl py-5 pl-12 pr-5 text-white focus:ring-2 focus:ring-secondary outline-none font-bold"
             placeholder="Ex: Culto de Celebração"
             value={formData.title}
             onChange={(e) => setFormData({ ...formData, title: e.target.value })}
           />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-black text-secondary uppercase tracking-widest pl-1">Propósito / Descrição</label>
        <div className="relative">
           <FileText className="absolute left-4 top-6 text-on-surface-variant opacity-40" size={18} />
           <textarea
             required
             className="w-full bg-surface-container-high border border-white/5 rounded-2xl py-5 pl-12 pr-5 text-white focus:ring-2 focus:ring-secondary outline-none font-medium min-h-[120px] resize-none"
             placeholder="Descreva o que acontecerá neste momento especial..."
             value={formData.description}
             onChange={(e) => setFormData({ ...formData, description: e.target.value })}
           />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-black text-secondary uppercase tracking-widest pl-1">Data & Hora</label>
          <div className="relative">
             <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40" size={18} />
             <input
               type="datetime-local"
               required
               className="w-full bg-surface-container-high border border-white/5 rounded-2xl py-5 pl-12 pr-5 text-white focus:ring-2 focus:ring-secondary outline-none font-bold"
               value={formData.start_time}
               onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
             />
          </div>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-black text-secondary uppercase tracking-widest pl-1">Localização</label>
          <div className="relative">
             <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40" size={18} />
             <input
               required
               className="w-full bg-surface-container-high border border-white/5 rounded-2xl py-5 pl-12 pr-5 text-white focus:ring-2 focus:ring-secondary outline-none font-bold uppercase tracking-wider text-[10px]"
               placeholder="Ex: Templo Principal"
               value={formData.location}
               onChange={(e) => setFormData({ ...formData, location: e.target.value })}
             />
          </div>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-black text-secondary uppercase tracking-widest pl-1">Link de Imagem (Banner)</label>
        <div className="relative">
           <Image className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-40" size={18} />
           <input
             className="w-full bg-surface-container-high border border-white/5 rounded-2xl py-5 pl-12 pr-5 text-white focus:ring-2 focus:ring-secondary outline-none font-mono text-[10px]"
             placeholder="https://imagem-do-evento.jpg"
             value={formData.image_url}
             onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
           />
        </div>
      </div>

      <div className="flex gap-4 pt-6">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-white/5 text-on-surface-variant font-black py-5 rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest text-[10px]"
        >
          Descartar
        </button>
        <button
          type="submit"
          disabled={loading || !formData.title}
          className="flex-[2] bg-secondary text-on-secondary font-black py-5 rounded-2xl shadow-2xl shadow-secondary/20 hover:bg-secondary/90 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-[10px]"
        >
          {loading ? 'Agendando...' : (
            <>
               Lançar na Agenda
               <Send size={18} />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
