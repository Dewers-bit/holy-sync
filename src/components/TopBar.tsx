import React, { useState } from 'react';
import { Search, Bell, LogOut, ChevronLeft, User as UserIcon, LayoutDashboard, ShieldCheck, Zap, X, MapPin } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { isDemoMode as DEMO_MODE } from '../lib/supabase';

export const TopBar: React.FC = () => {
  const { signOut, user, profile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const isHome = location.pathname === '/';
  const isAdminPanel = location.pathname === '/admin';
  const isSuperUser = profile?.role === 'super_admin';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-3xl border-b border-white/5 shadow-sm">
      {DEMO_MODE && (
        <div className="w-full bg-primary/20 text-primary py-1.5 px-4 text-center border-b border-primary/10 select-none">
           <span className="text-[9px] font-black uppercase tracking-[0.3em]">Criptografia de Ponta-a-Ponta • Ambiente Seguro SaaS</span>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center gap-6">
        
        {/* Left: Branding */}
        <div className="flex items-center gap-4 flex-none">
          {!isHome && (
            <button 
              onClick={() => navigate(-1)}
              className="p-3 text-on-surface-variant hover:text-white transition-all bg-white/[0.03] hover:bg-white/[0.08] rounded-2xl border border-white/5 active:scale-90"
              title="Voltar"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          <Link to="/" className="flex items-center gap-3 group">
             <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary to-primary-container flex items-center justify-center shadow-2xl shadow-primary/20 transition-all group-active:scale-90">
                <Zap size={20} className="text-white fill-current" />
             </div>
             <div className="hidden sm:block">
               <h1 className="font-black text-xl italic tracking-tighter leading-none group-hover:text-primary transition-colors uppercase">Holy <span className="text-primary italic">Sync</span></h1>
               <div className="flex items-center gap-1.5 mt-0.5">
                  <MapPin size={10} className="text-primary opacity-60" />
                  <p className="text-[8px] font-black text-on-surface-variant uppercase tracking-widest">{isAdminPanel ? 'Nível Global' : (profile?.church?.name || 'SaaS Platform')}</p>
               </div>
             </div>
          </Link>
        </div>

        {/* Global Search & Notifications */}
        <div className="flex items-center gap-2 sm:gap-4 ml-auto">
          <div className="flex items-center gap-1 bg-white/[0.03] p-1.5 rounded-2xl border border-white/5 mr-2">
            {!isAdminPanel && (
               <>
                 <button 
                   onClick={() => navigate('/explore')}
                   className="p-2.5 text-on-surface-variant hover:text-white transition-all rounded-xl hover:bg-white/5" 
                   title="Busca Global"
                 >
                    <Search size={22} />
                 </button>
                 <button 
                   onClick={() => setShowNotifications(!showNotifications)}
                   className="p-2.5 text-on-surface-variant hover:text-white transition-all rounded-xl hover:bg-white/5 relative" 
                   title="Notificações"
                 >
                    <Bell size={22} />
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-primary rounded-full border-2 border-surface animate-pulse shadow-glow" />
                 </button>
               </>
            )}
            {isSuperUser && !isAdminPanel && (
              <Link 
                to="/admin" 
                className="flex items-center gap-2 px-4 py-2.5 bg-primary text-on-primary rounded-xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
                title="Centro de Comando"
              >
                <ShieldCheck size={18} />
                <span className="text-[9px] font-black uppercase tracking-[0.2em] hidden md:inline">Admin Global</span>
              </Link>
            )}
            {isAdminPanel && (
               <Link to="/" className="flex items-center gap-2 px-6 py-2.5 bg-secondary text-on-secondary rounded-xl hover:bg-secondary/90 shadow-xl shadow-secondary/20 font-black uppercase text-[10px] tracking-widest">
                  Sair do Painel SaaS
               </Link>
            )}
          </div>
          
          {/* User Profile / Logout */}
          <div className="flex items-center gap-3 pl-4 border-l border-white/5 h-10 group relative">
             <div className="flex flex-col items-end hidden md:flex text-right mr-2 transition-all group-hover:opacity-40">
               <span className="text-[11px] font-black text-white leading-none tracking-tight uppercase truncate max-w-[120px]">{profile?.full_name || 'Visitante'}</span>
               <span className="text-[8px] font-black text-primary uppercase tracking-[0.3em] mt-1 opacity-60">Status: {profile?.role || 'user'}</span>
             </div>
             <div className="w-10 h-10 rounded-2xl bg-surface-container-high border border-white/10 flex items-center justify-center overflow-hidden hover:border-primary/50 transition-all cursor-pointer shadow-lg shadow-black/40">
               {profile?.full_name ? (
                 <div className="w-full h-full bg-gradient-to-tr from-primary/20 to-primary/5 flex items-center justify-center text-primary font-black text-lg">
                   {profile.full_name.charAt(0)}
                 </div>
               ) : (
                 <UserIcon size={20} className="text-on-surface-variant" />
               )}
             </div>

             {/* Hidden Context Menu (Simulated) */}
             <button 
               onClick={handleSignOut}
               className="p-3 text-error/30 hover:text-error hover:bg-error/10 transition-all rounded-xl ml-1 group-hover:text-error"
               title="Deslogar com Segurança"
             >
               <LogOut size={18} />
             </button>
          </div>
        </div>
      </div>

      {/* Notifications Overlay (Interactive Mock-up) */}
      {showNotifications && (
         <div className="absolute top-24 right-5 w-80 bg-surface-container-low border border-white/10 rounded-[2.5rem] shadow-2xl p-6 animate-in slide-in-from-top-4 duration-300">
            <div className="flex items-center justify-between mb-6">
               <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Missões de Notificação</h4>
               <button onClick={() => setShowNotifications(false)} className="text-on-surface-variant hover:text-white"><X size={16}/></button>
            </div>
            <div className="space-y-4">
               <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
                  <div className="text-xs font-bold text-white">Contribuição Confirmada</div>
                  <div className="text-[10px] text-on-surface-variant font-medium">Seu dízimo foi validado com sucesso pela secretaria da igreja. 🙏</div>
                  <div className="text-[8px] font-black uppercase text-secondary tracking-widest pt-1">Há 10 minutos</div>
               </div>
               <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1 opacity-50">
                  <div className="text-xs font-bold text-white">Novo Post no Feed</div>
                  <div className="text-[10px] text-on-surface-variant font-medium">O Pastor postou fotos do batismo de domingo! 🎊</div>
                  <div className="text-[8px] font-black uppercase text-on-surface-variant tracking-widest pt-1">Ontem</div>
               </div>
            </div>
         </div>
      )}
    </header>
  );
};
