import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Image, Send, X, ShieldCheck } from 'lucide-react';
import { DemoPosts } from '../../lib/demoStore';

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true';

interface AddPostFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const AddPostForm: React.FC<AddPostFormProps> = ({ onSuccess, onCancel }) => {
  const { profile } = useAuth();
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (DEMO_MODE) {
        DemoPosts.add({
          content,
          image_url: imageUrl || undefined,
          type: imageUrl ? 'image' : 'text',
          church_id: profile?.church_id || 'demo-church-id',
          author: { 
            full_name: profile?.full_name || 'Admin Demo', 
            avatar_url: '', 
            role: profile?.role || 'admin' 
          }
        });
        setTimeout(() => {
           onSuccess();
        }, 500);
        return;
      }

      const { error } = await supabase.from('posts').insert({
        content,
        image_url: imageUrl || null,
        church_id: profile?.church_id,
        author_id: profile?.id,
        type: imageUrl ? 'image' : 'text'
      });

      if (error) throw error;
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 p-1">
      <div className="space-y-6">
        {/* Author Preview */}
        <div className="flex items-center gap-4 p-4 bg-white/[0.03] rounded-[2rem] border border-white/5">
          <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary font-black border border-primary/20 shadow-xl">
            {profile?.full_name?.charAt(0) || 'A'}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
               <span className="text-sm font-black text-white">{(profile as any)?.full_name || 'Usuário Local'}</span>
               <ShieldCheck size={14} className="text-primary" />
            </div>
            <div className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest opacity-60">Status: {(profile as any)?.role || 'Visitante'}</div>
          </div>
        </div>

        {/* Text Area */}
        <textarea
          required
          autoFocus
          className="w-full bg-transparent border-none p-2 text-white text-xl placeholder:text-on-surface-variant/30 focus:ring-0 outline-none min-h-[180px] resize-none font-medium leading-relaxed tracking-tight"
          placeholder="O que está acontecendo na comunidade hoje? Compartilhe uma palavra ou foto..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        {/* Media Upload (Mock) */}
        <div className="pt-6 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-3 bg-surface-container-high/40 p-4 rounded-2xl border border-white/5 group focus-within:border-primary/40 transition-all">
            <Image size={22} className="text-primary opacity-40 group-focus-within:opacity-100 transition-opacity" />
            <input
              type="text"
              placeholder="Link da Imagem (Opcional)"
              className="bg-transparent border-none py-1 px-1 text-white text-xs flex-1 outline-none font-medium"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>
          
          {imageUrl && (
            <div className="relative rounded-[2.5rem] overflow-hidden aspect-video border-2 border-white/5 shadow-2xl group">
              <img src={imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" alt="preview" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <button
                type="button"
                onClick={() => setImageUrl('')}
                className="absolute top-4 right-4 bg-black/60 backdrop-blur-xl p-3 rounded-full text-white hover:bg-error transition-all shadow-2xl border border-white/10"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      {error && <div className="text-error font-black uppercase tracking-widest text-[9px] text-center bg-error/10 py-3 rounded-xl border border-error/20 animate-pulse">{error}</div>}

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-white/5 text-on-surface-variant font-black py-5 rounded-[2rem] hover:bg-white/10 transition-all uppercase tracking-widest text-[10px]"
        >
          Descartar
        </button>
        <button
          type="submit"
          disabled={loading || !content.trim()}
          className="flex-[2] bg-primary text-on-primary font-black py-5 rounded-[2rem] shadow-2xl shadow-primary/20 hover:bg-primary/90 transition-all disabled:opacity-30 disabled:grayscale flex items-center justify-center gap-3 uppercase tracking-widest text-[10px]"
        >
          {loading ? 'Sincronizando...' : (
            <>
               Lançar no Feed
               <Send size={18} />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
