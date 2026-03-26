import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Dashboard } from './pages/Dashboard';
import { Members } from './pages/Members';
import { Finances } from './pages/Finances';
import { Departments } from './pages/Departments';
import { Cells } from './pages/Cells';
import { Events } from './pages/Events';
import { Schedules } from './pages/Schedules';
import { SuperAdmin } from './pages/SuperAdmin';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Plans } from './pages/Plans';
import { ShieldAlert, CreditCard, ExternalLink, Zap } from 'lucide-react';

const BlockedScreen: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-surface px-6 text-center">
    <div className="max-w-xl w-full bg-surface-container-low p-12 rounded-[4rem] border border-white/5 shadow-2xl space-y-8 relative overflow-hidden">
       <div className="absolute top-0 right-0 w-32 h-32 bg-error/10 blur-[60px] -mr-16 -mt-16" />
       
       <div className="w-24 h-24 bg-error/10 text-error rounded-[2.5rem] flex items-center justify-center mx-auto border border-white/5 shadow-xl">
          <ShieldAlert size={48} className="animate-pulse" />
       </div>

       <div className="space-y-4">
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase leading-tight">Acesso Suspenso</h1>
          <p className="text-on-surface-variant font-medium leading-relaxed">
             O período de licenciamento desta igreja expirou ou o acesso foi bloqueado administrativamente. 
             Entre em contato com o suporte global para regularizar sua assinatura.
          </p>
       </div>

       <div className="pt-6 space-y-4">
          <Link to="/plans" className="w-full py-5 bg-primary text-on-primary font-black rounded-2xl flex items-center justify-center gap-3 shadow-2xl shadow-primary/20 uppercase tracking-widest text-[10px]">
             <Zap size={18} /> Ver Planos e Renovar
          </Link>
          <a href="https://wa.me/244936964366" target="_blank" className="w-full py-4 text-white/40 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:text-white transition-all">
             Contactar Suporte Global <ExternalLink size={14} />
          </a>
       </div>
    </div>
  </div>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, profile, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-surface">Loading Core...</div>;
  if (!user) return <Navigate to="/login" />;

  const isSuperAdmin = profile?.role === 'super_admin';
  const isBlocked = profile?.church?.subscription_status === 'blocked';
  const isExpired = new Date(profile?.church?.trial_end_date || 0) < new Date();

  // SaaS Enforced Blocking - Only for normal users
  if (!isSuperAdmin && (isBlocked || isExpired)) {
    return <BlockedScreen />;
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-surface text-white">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/plans" element={<Plans />} />

            {[
              { p: "/", e: <Home /> },
              { p: "/explore", e: <Explore /> },
              { p: "/dashboard", e: <Dashboard /> },
              { p: "/members", e: <Members /> },
              { p: "/finances", e: <Finances /> },
              { p: "/departments", e: <Departments /> },
              { p: "/cells", e: <Cells /> },
              { p: "/events", e: <Events /> },
              { p: "/schedules", e: <Schedules /> },
              { p: "/admin", e: <SuperAdmin /> },
            ].map((route) => (
              <Route key={route.p} path={route.p} element={
                <ProtectedRoute>
                  <div className="pb-32">
                    <TopBar />
                    {route.e}
                    <BottomNav />
                  </div>
                </ProtectedRoute>
              } />
            ))}
            
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
