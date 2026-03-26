import React, { useEffect, useState } from 'react';
import { StoryCircle } from '../components/StoryCircle';
import { VerseCard } from '../components/VerseCard';
import { STORIES } from '../constants';
import { supabase, isDemoMode as DEMO_MODE } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Modal } from '../components/Modal';
import { AddPostForm } from '../components/forms/AddPostForm';
import { DemoPosts, DemoGoals, DemoChurchGoal, DemoPost } from '../lib/demoStore';
import { Heart, MessageCircle, PlusCircle, Users, Wallet, Layers, Calendar, ShieldCheck, PartyPopper, Target, Sparkles, TrendingUp, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  const { profile } = useAuth();
  const [posts, setPosts] = useState<DemoPost[]>([]);
  const [goals, setGoals] = useState<DemoChurchGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const isManagement = profile?.role === 'admin' || profile?.role === 'pastor' || profile?.role === 'leader_cell';

  useEffect(() => { 
    fetchData(); 
  }, [profile]);

  const fetchData = async () => {
    setLoading(true);
    if (DEMO_MODE) {
      setPosts(DemoPosts.getAll());
      setGoals(DemoGoals.getAll());
      setLoading(false);
      return;
    }
    // Real Supabase calls here...
    setLoading(false);
  };

  const QUICK_LINKS = [
    { label: 'Membros', path: '/members', icon: <Users size={20} />, color: 'bg-primary/10 text-primary' },
    { label: 'Finanças', path: '/finances', icon: <Wallet size={20} />, color: 'bg-secondary/10 text-secondary' },
    { label: 'Células', path: '/cells', icon: <Layers size={20} />, color: 'bg-tertiary/10 text-tertiary' },
    { label: 'Filas/Agenda', path: '/events', icon: <Calendar size={20} />, color: 'bg-secondary/10 text-secondary' },
    { label: 'Portal Admin', path: '/admin', icon: <ShieldCheck size={20} />, color: 'bg-error/10 text-error', role: 'super_admin' },
  ].filter(link => !link.role || profile?.role === link.role);

  const handleLike = (id: string) => {
    if (likedPosts.has(id)) return;
    if (DEMO_MODE) {
      DemoPosts.like(id);
      setPosts(DemoPosts.getAll());
    }
    setLikedPosts(prev => new Set([...prev, id]));
  };

  const getDayGreeting = () => {
     const hrs = new Date().getHours();
     if (hrs < 12) return "Bom dia";
     if (hrs < 18) return "Boa tarde";
     return "Boa noite";
  };

  return (
    <div className="max-w-xl mx-auto px-5 pt-20 pb-40 space-y-8">
      
      {/* Personalized Header */}
      <header className="flex items-center justify-between py-4">
         <div className="space-y-1">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Graça & Paz 👋</h2>
            <h3 className="text-3xl font-black text-white tracking-tighter">
               {getDayGreeting()}, <span className="text-primary italic">{(profile as any)?.full_name?.split(' ')[0]}</span>
            </h3>
         </div>
         <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-[1.5rem] flex items-center justify-center text-white/40">
            <Sparkles size={24} />
         </div>
      </header>

      {/* Stories - Global Community Moments */}
      <section className="flex gap-4 overflow-x-auto hide-scrollbar py-2 border-b border-white/5 pb-6">
        {STORIES.map((story) => (
          <StoryCircle key={story.id} {...story} />
        ))}
        {isManagement && (
           <button onClick={() => setIsModalOpen(true)} className="flex flex-col items-center gap-2 group min-w-[70px]">
              <div className="w-16 h-16 rounded-[2rem] border-2 border-dashed border-primary/40 flex items-center justify-center text-primary group-hover:bg-primary/10 transition-all">
                 <PlusCircle size={24} />
              </div>
              <span className="text-[8px] font-black uppercase text-on-surface-variant group-hover:text-white">Postar</span>
           </button>
        )}
      </section>

      {/* Verse of the Day (Pillar of Faith) */}
      <VerseCard />

      {/* Pillar 4: Transparency & Goals (Destaque da Semana) */}
      {goals.length > 0 && (
         <section className="bg-surface-container-low rounded-[3rem] border border-white/5 p-8 space-y-6 relative overflow-hidden group shadow-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform"><Target size={80} className="text-primary" /></div>
            <div className="flex items-center gap-3">
               <div className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                  <TrendingUp size={12} /> Missão em Progresso
               </div>
            </div>
            <div className="space-y-2 relative z-10">
               <h4 className="text-2xl font-black text-white tracking-tight">{goals[0].title}</h4>
               <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">{goals[0].description}</p>
            </div>
            <div className="space-y-3 relative z-10">
               <div className="flex justify-between items-end">
                  <div className="text-[10px] font-black text-primary uppercase tracking-widest">Kz {goals[0].current_amount.toLocaleString()} <span className="text-white/30">de {goals[0].target_amount.toLocaleString()}</span></div>
                  <div className="text-[10px] font-black text-white">{Math.round((goals[0].current_amount / goals[0].target_amount) * 100)}%</div>
               </div>
               <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <div className="h-full bg-primary transition-all duration-1000 shadow-lg shadow-primary/20" style={{ width: `${(goals[0].current_amount / goals[0].target_amount) * 100}%` }} />
               </div>
            </div>
         </section>
      )}

      {/* Quick Access Menu */}
      <div className="grid grid-cols-4 gap-3">
        {QUICK_LINKS.slice(0, 4).map(link => (
          <Link 
            key={link.path} to={link.path}
            className="bg-surface-container-low border border-white/5 rounded-[2rem] p-4 flex flex-col items-center gap-3 hover:bg-white/5 transition-all active:scale-95 group"
          >
            <div className={`p-3.5 rounded-2xl transition-transform group-hover:scale-110 ${link.color}`}>
              {link.icon}
            </div>
            <span className="text-[8px] font-black uppercase tracking-widest text-on-surface-variant group-hover:text-primary">
              {link.label}
            </span>
          </Link>
        ))}
      </div>

      {/* Pillar 2: Member Recognition (Horizontal List) */}
      <section className="space-y-4">
         <div className="flex items-center justify-between px-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant">Celebrações da Semana</h4>
            <PartyPopper size={16} className="text-secondary animate-bounce" />
         </div>
         <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
            <div className="min-w-[140px] bg-secondary/5 border border-secondary/20 p-5 rounded-[2rem] flex flex-col items-center text-center gap-3 group hover:bg-secondary/10 transition-all">
               <div className="w-12 h-12 bg-secondary/20 text-secondary rounded-full flex items-center justify-center font-black border-2 border-secondary/20">S</div>
               <div className="space-y-1">
                  <p className="text-[10px] font-bold text-white">Irmã Sandra</p>
                  <p className="text-[8px] font-black uppercase text-secondary tracking-widest">10 anos Batismo</p>
               </div>
            </div>
            <div className="min-w-[140px] bg-white/5 border border-white/10 p-5 rounded-[2rem] flex flex-col items-center text-center gap-3 group hover:bg-white/10 transition-all">
               <div className="w-12 h-12 bg-white/10 text-white rounded-full flex items-center justify-center font-black">R</div>
               <div className="space-y-1">
                  <p className="text-[10px] font-bold text-white">Ricardo Diniz</p>
                  <p className="text-[8px] font-black uppercase text-on-surface-variant tracking-widest">Aniversário</p>
               </div>
            </div>
         </div>
      </section>

      {/* Pillar 1: Social Community Feed */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
           <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant">Linha do Tempo</h4>
           <Link to="/explore" className="text-[10px] font-black text-primary uppercase tracking-[0.2em] hover:underline">Ver TUDO</Link>
        </div>
        
        {loading ? (
          <div className="text-center py-20 animate-pulse text-on-surface-variant uppercase tracking-widest text-[10px]">Harmonizando Comunidade...</div>
        ) : posts.map((post) => (
          <article key={post.id} className="bg-surface-container-low rounded-[3rem] border border-white/5 overflow-hidden group shadow-2xl">
            {/* Header */}
            <div className="flex items-center gap-4 p-6">
               <div className="w-11 h-11 rounded-2xl bg-primary/20 flex items-center justify-center font-black text-primary border border-primary/10">
                  {post.author?.full_name?.charAt(0).toUpperCase()}
               </div>
               <div className="flex-1">
                  <div className="flex items-center gap-2">
                     <span className="text-sm font-black text-white tracking-tight">{post.author?.full_name}</span>
                     {post.author?.role === 'pastor' && <ShieldCheck size={14} className="text-primary" />}
                  </div>
                  <div className="text-[9px] text-on-surface-variant font-black uppercase tracking-[0.1em] flex items-center gap-2">
                     {new Date(post.created_at).toLocaleDateString()} <span className="opacity-20">•</span> {post.author?.role}
                  </div>
               </div>
               <button className="p-3 text-white/20 hover:text-white transition-all"><Share2 size={18} /></button>
            </div>

            {/* Content */}
            <div className="px-8 pb-3">
               <p className="text-[13px] text-white/80 leading-relaxed font-medium">{post.content}</p>
            </div>

            {/* Media */}
            {post.image_url && (
              <div className="aspect-square w-full p-4">
                 <img src={post.image_url} alt="" className="w-full h-full object-cover rounded-[2rem] shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-1000" />
              </div>
            )}

            {/* Actions */}
            <div className="px-8 py-6 flex items-center gap-8 border-t border-white/[0.02]">
               <button onClick={() => handleLike(post.id)} className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all ${likedPosts.has(post.id) ? 'text-red-400' : 'text-on-surface-variant hover:text-white'}`}>
                  <Heart size={20} fill={likedPosts.has(post.id) ? 'currentColor' : 'none'} className={likedPosts.has(post.id) ? 'scale-110' : ''} />
                  {post.likes_count} Curtidas
               </button>
               <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-white transition-all">
                  <MessageCircle size={20} />
                  {post.comments_count} Comentários
               </button>
            </div>
          </article>
        ))}
      </div>

      {/* FAB - Create Post (Mobile) */}
      {isManagement && (
         <button onClick={() => setIsModalOpen(true)} className="fixed bottom-32 right-6 w-16 h-16 bg-primary text-on-primary rounded-[1.8rem] shadow-2xl shadow-primary/20 flex items-center justify-center active:scale-90 transition-all z-50">
            <PlusCircle size={28} />
         </button>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nova Publicação">
         <AddPostForm onSuccess={() => { setIsModalOpen(false); fetchData(); }} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};
