import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Wallet, Users, Layout, Layers, Calendar, ClipboardList } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const BottomNav: React.FC = () => {
  const { profile } = useAuth();
  const location = useLocation();

  const navItems = [
    { icon: <Home size={20} />, label: 'Início', path: '/', roles: ['admin', 'leader', 'member', 'super_admin'] },
    { icon: <Users size={20} />, label: 'Membros', path: '/members', roles: ['admin', 'leader', 'super_admin'] },
    { icon: <Layers size={20} />, label: 'Células', path: '/cells', roles: ['admin', 'leader', 'super_admin'] },
    { icon: <Layout size={20} />, label: 'Depart.', path: '/departments', roles: ['admin', 'leader', 'super_admin'] },
    { icon: <Calendar size={20} />, label: 'Agenda', path: '/events', roles: ['admin', 'leader', 'super_admin'] },
    { icon: <ClipboardList size={20} />, label: 'Escalas', path: '/schedules', roles: ['admin', 'leader', 'super_admin'] },
    { icon: <Wallet size={20} />, label: 'Finanças', path: '/finances', roles: ['admin', 'super_admin'] },
    { icon: <User size={18} />, label: 'Painel', path: '/dashboard', roles: ['admin', 'leader', 'member', 'super_admin'] },
  ];

  // Map backend roles to the ones used here if necessary, or ensure they match
  const currentRole = profile?.role || 'member';
  const filteredItems = navItems.filter(item => {
    if (currentRole === 'super_admin') return true;
    if (currentRole === 'admin') return item.roles.includes('admin');
    if (currentRole.includes('leader')) return item.roles.includes('leader');
    return item.roles.includes('member');
  });

  return (
    <nav className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-2 pointer-events-none">
      <div className="bg-surface-container-high/95 backdrop-blur-3xl w-full max-w-[98%] sm:max-w-3xl rounded-[2.5rem] shadow-2xl flex justify-between items-center py-3 px-6 pointer-events-auto border border-white/10 ring-1 ring-white/5 mx-auto overflow-x-auto scrollbar-hide">
        <div className="flex justify-between items-center w-full min-w-max gap-4">
          {filteredItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1.5 transition-all flex-none px-2 ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-white'
                }`}
              >
                <div className={`p-2.5 rounded-2xl transition-all ${isActive ? 'bg-primary/20 scale-110 shadow-lg shadow-primary/10' : 'hover:bg-white/5'}`}>
                   {React.cloneElement(item.icon as React.ReactElement, { size: 20 })}
                </div>
                <span className={`text-[8px] font-black uppercase tracking-widest text-center ${isActive ? 'opacity-100' : 'opacity-40'}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
