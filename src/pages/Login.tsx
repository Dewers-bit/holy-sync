import React, { useState, useEffect } from 'react';
import { supabase, hasRealSupabase } from '../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';
import { DEMO_MODE, DEMO_USER, DEMO_PROFILE } from '../contexts/AuthContext';
import { Rocket, ShieldCheck, ChevronRight, Layout, Info, AlertTriangle } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showRealLogin, setShowRealLogin] = useState(false);
  const navigate = useNavigate();

  // If already logged in (demo or real), redirect
  useEffect(() => {
    const demoLoggedIn = localStorage.getItem('demo_logged_in') === 'true';
    if (demoLoggedIn && DEMO_MODE) {
       navigate('/dashboard');
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message === 'Invalid login credentials' ? 'Credenciais inválidas' : err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setLoading(true);
    // Add small artificial delay for feedback
    setTimeout(() => {
        localStorage.setItem('demo_logged_in', 'true');
        window.location.href = '/dashboard';
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-surface relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-tertiary opacity-50" />
      <div className="absolute -top-[10%] -right-[5%] w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute -bottom-[10%] -left-[5%] w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />

      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Side: Branding & Info */}
        <div className="space-y-8">
          <div className="space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest border border-primary/20">
              <ShieldCheck size={16} /> My Church SaaS
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight tracking-tighter text-balance">
              Sua igreja, <br /><span className="text-primary italic">conectada.</span>
            </h1>
            <p className="text-on-surface-variant text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
              Acompanhe membros, finanças e departamentos em tempo real com a plataforma definitiva para gestão ministerial.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="bg-surface-container-low p-5 rounded-3xl border border-white/5 space-y-2">
                <Layout size={24} className="text-secondary" />
                <div className="text-xs font-bold text-white uppercase tracking-wider">Gestão Total</div>
                <p className="text-[10px] text-on-surface-variant leading-relaxed opacity-80">Controle membros, dízimos e células em um só lugar.</p>
             </div>
             <div className="bg-surface-container-low p-5 rounded-3xl border border-white/5 space-y-2">
                <Rocket size={24} className="text-tertiary" />
                <div className="text-xs font-bold text-white uppercase tracking-wider">Interface Social</div>
                <p className="text-[10px] text-on-surface-variant leading-relaxed opacity-80">Feed interativo para engajar sua comunidade.</p>
             </div>
          </div>
        </div>

        {/* Right Side: Auth Choice */}
        <div className="bg-surface-container-low p-1 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
          
          {DEMO_MODE && (
            <div className="absolute top-0 left-0 right-0 bg-primary/10 py-2 border-b border-primary/20 text-center">
               <span className="text-[10px] font-black uppercase text-primary tracking-widest flex items-center justify-center gap-2">
                 <AlertTriangle size={12} /> Modo de Sugestão Ativo
               </span>
            </div>
          )}

          <div className="bg-surface-container-high/50 p-8 lg:p-12 rounded-[2.8rem] space-y-8 pt-14">
            
            {!showRealLogin ? (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-3xl font-black text-white tracking-tight">Bem-vindo</h2>
                  <p className="text-on-surface-variant text-sm">Pronto para transformar sua igreja?</p>
                </div>

                <div className="space-y-4 pt-4">
                  <button
                    onClick={handleDemoLogin}
                    disabled={loading}
                    className="w-full bg-gradient-to-tr from-primary to-primary-container text-on-primary group flex items-center justify-between p-6 rounded-[2rem] transition-all hover:translate-x-1 hover:shadow-2xl hover:shadow-primary/30 active:scale-[0.98] disabled:opacity-50"
                  >
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                        <Rocket size={28} className="group-hover:rotate-12 transition-transform" />
                      </div>
                      <div>
                        <div className="font-black text-xl">Entrar via Demo</div>
                        <div className="text-xs opacity-80">Acesse com dados simulados agora.</div>
                      </div>
                    </div>
                    <ChevronRight size={28} />
                  </button>

                  <div className="relative py-4">
                     <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                     <div className="relative flex justify-center text-[10px]"><span className="bg-surface-container-low px-4 text-on-surface-variant uppercase font-black tracking-widest opacity-50">ou use sua conta</span></div>
                  </div>

                  <button
                    onClick={() => setShowRealLogin(true)}
                    className="w-full bg-surface-container-highest text-white group flex items-center justify-between p-6 rounded-[2rem] border border-white/5 transition-all hover:bg-surface-bright active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-4 text-left">
                      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-primary/50 transition-colors">
                        <ShieldCheck size={28} className="text-primary" />
                      </div>
                      <div>
                        <div className="font-bold text-lg">Área do Cliente</div>
                        <div className="text-[10px] text-on-surface-variant uppercase font-black opacity-60">Login Profissional</div>
                      </div>
                    </div>
                    <ChevronRight size={24} className="opacity-40" />
                  </button>
                </div>

                <div className="text-center pt-4">
                  <span className="text-xs text-on-surface-variant">Ainda não tem conta? </span>
                  <Link to="/plans" className="text-primary font-bold text-sm hover:underline">Solicitar Acesso</Link>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <button onClick={() => setShowRealLogin(false)} className="bg-white/5 p-2 rounded-xl text-on-surface-variant hover:text-white transition-all">
                    <ChevronRight size={20} className="rotate-180" />
                  </button>
                  <h2 className="text-2xl font-black text-white">Acesso Real</h2>
                  <div className="w-10" /> 
                </div>

                <form className="space-y-5" onSubmit={handleLogin}>
                  <div className="space-y-1">
                    <input
                      type="email"
                      required
                      placeholder="seu@email.com"
                      className="w-full bg-surface-container-low border border-white/5 rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-on-surface-variant/30 text-center"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <input
                      type="password"
                      required
                      placeholder="Sua senha"
                      className="w-full bg-surface-container-low border border-white/5 rounded-2xl p-4 text-white focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-on-surface-variant/30 text-center"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>

                  {error && <div className="text-error text-[10px] uppercase font-black text-center bg-error/10 py-3 rounded-xl border border-error/20">{error}</div>}

                  <button
                    type="submit"
                    disabled={loading || (!hasRealSupabase && !DEMO_MODE)}
                    className="w-full bg-primary text-on-primary font-black py-5 rounded-[1.8rem] transition-all hover:bg-primary/90 active:scale-[0.98] shadow-2xl shadow-primary/20 disabled:opacity-50 disabled:grayscale"
                  >
                    {loading ? 'Validando...' : 'Entrar no Sistema'}
                  </button>
                  
                  {!hasRealSupabase && (
                    <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-start gap-3">
                       <Info size={16} className="text-amber-500 shrink-0 mt-0.5" />
                       <p className="text-[10px] text-amber-500 leading-tight">
                         Credenciais profissionais não detectadas no servidor. Utilize o <strong>Modo Demo</strong> para testar as funcionalidades.
                       </p>
                    </div>
                  )}
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
