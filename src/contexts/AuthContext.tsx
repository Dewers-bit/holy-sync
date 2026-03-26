import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, hasRealSupabase, isDemoMode as DEMO_MODE } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

if (!hasRealSupabase) {
  console.info('[My Church] Supabase not configured. Auto-enabling Demo Mode.');
}

interface Profile {
  id: string;
  church_id: string;
  full_name: string;
  role: 'super_admin' | 'admin' | 'leader' | 'member';
  church: {
    name: string;
    plan_type: string;
    subscription_status: string;
    trial_end_date: string;
  };
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signOut: () => Promise<void>;
  isDemoMode: boolean;
}

// Demo profile used when VITE_DEMO_MODE=true
const DEMO_PROFILE: Profile = {
  id: 'demo-user-id',
  church_id: 'demo-church-id',
  full_name: 'Admin Demo',
  role: 'super_admin',
  church: {
    name: 'My Church (Demo)',
    plan_type: 'small',
    subscription_status: 'active',
    trial_end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
  },
};

const DEMO_USER = {
  id: 'demo-user-id',
  email: 'demo@dwchurch.com',
} as User;

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (DEMO_MODE) {
      // In demo mode, check localStorage for demo login state
      const demoLoggedIn = localStorage.getItem('demo_logged_in') === 'true';
      if (demoLoggedIn) {
        setUser(DEMO_USER);
        setProfile(DEMO_PROFILE);
      }
      setLoading(false);
      return;
    }

    // Real Supabase auth
    const getSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
        if (session?.user) {
          await fetchProfile(session.user.id);
        }
      } catch (e) {
        console.warn('Supabase auth error, check your credentials:', e);
      } finally {
        setLoading(false);
      }
    };

    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        await fetchProfile(session.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select(`*, church:churches(*)`)
        .eq('id', id)
        .single();
      
      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const signOut = async () => {
    if (DEMO_MODE) {
      localStorage.removeItem('demo_logged_in');
      setUser(null);
      setProfile(null);
      return;
    }
    await supabase.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signOut, isDemoMode: DEMO_MODE }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Export demo utilities for Login page
export { DEMO_MODE, DEMO_USER, DEMO_PROFILE };
