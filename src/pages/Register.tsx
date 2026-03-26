import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, Church, ShieldCheck, UserPlus, Star } from 'lucide-react';

export const Register: React.FC = () => {
  const [searchParams] = useSearchParams();
  const churchIdFromUrl = searchParams.get('church_id');
  const roleFromUrl = searchParams.get('role') || 'member';

  const [churchName, setChurchName] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const isMagicLink = !!churchIdFromUrl;

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (import.meta.env.VITE_DEMO_MODE === 'true') {
      await new Promise(r => setTimeout(r, 1000));
      localStorage.setItem('demo_logged_in', 'true');
      // In demo mode, we just simulate the role assignment
      window.location.href = '/dashboard';
      return;
    }

    try {
      let finalChurchId = churchIdFromUrl;

      // 1. If not a magic link, create the church first (Admin Self-onboarding)
      if (!isMagicLink) {
        const slug = churchName.toLowerCase().replace(/\s+/g, '-');
        const { data: church, error: churchError } = await supabase
          .from('churches')
          .insert({ name: churchName, slug })
          .select()
          .single();

        if (churchError) throw churchError;
        finalChurchId = church.id;
      }

      // 2. Sign up the user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          }
        }
      });

      if (authError) throw authError;

      // 3. Create the profile linked to the church
      if (authData.user && finalChurchId) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: authData.user.id,
            church_id: finalChurchId,
            full_name: fullName,
            role: isMagicLink ? roleFromUrl : 'admin' // Force 'admin' if self-registering
          });

        if (profileError) throw profileError;
      }

      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-surface py-12">
      <div className="max-w-md w-full space-y-8 bg-surface-container-low p-10 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
        
        {/* Visual Flair */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 blur-[60px] -ml-16 -mb-16" />

        <div className="text-center relative z-10">
          <div className="w-20 h-20 bg-primary/20 text-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary/20">
             {roleFromUrl === 'admin' ? <ShieldCheck size={40} /> : <UserPlus size={40} />}
          </div>
          <h2 className="text-3xl font-black text-white tracking-tighter">
            {isMagicLink ? (roleFromUrl === 'admin' ? 'Acesso Administrativo' : 'Cadastro de Membro') : 'Criar Conta Church'}
          </h2>
          <p className="mt-2 text-sm text-on-surface-variant font-medium">
            {isMagicLink ? 'Você foi convidado para se juntar à comunidade.' : 'Comece a gerir sua igreja de forma profissional.'}
          </p>
        </div>

        <form className="mt-8 space-y-5 relative z-10" onSubmit={handleRegister}>
          
          {/* Show Church Name only for new self-registrations */}
          {!isMagicLink && (
            <div className="space-y-1">
              <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-1">Nome da Sua Igreja</label>
              <input
                type="text"
                required
                className="w-full bg-surface-container-high border border-white/5 rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="Ex: Igreja Transformação"
                value={churchName}
                onChange={(e) => setChurchName(e.target.value)}
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-1">Seu Nome Completo</label>
            <input
              type="text"
              required
              className="w-full bg-surface-container-high border border-white/5 rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary outline-none transition-all"
              placeholder="Ex: João Silva"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-1">Email de Acesso</label>
            <input
              type="email"
              required
              className="w-full bg-surface-container-high border border-white/5 rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary outline-none transition-all"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-primary uppercase tracking-widest pl-1">Criar Senha</label>
            <input
              type="password"
              required
              className="w-full bg-surface-container-high border border-white/5 rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary outline-none transition-all"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {isMagicLink && (
             <div className="p-4 bg-primary/10 border border-primary/20 rounded-2xl flex items-center gap-3">
                <Star size={18} className="text-primary animate-pulse" />
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">Ativando convite: {roleFromUrl}</span>
             </div>
          )}

          {error && <div className="bg-error/10 text-error text-xs p-4 rounded-xl text-center border border-error/20 font-bold">{error}</div>}

          <div className="space-y-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-primary text-on-primary font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all active:scale-[0.98] uppercase tracking-widest text-xs"
            >
              {loading ? 'Processando...' : (isMagicLink ? 'Ativar minha conta' : 'Criar minha igreja')}
            </button>
            <Link to="/login" className="w-full py-4 text-white/40 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:text-white transition-all">
              <ChevronLeft size={16} /> Já tenho conta, entrar.
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
