// ─── Types ───────────────────────────────────────────────────────────────────

export type DemoChurch = {
  id: string;
  name: string;
  slug: string;
  plan_type: string;
  subscription_status: string;
  trial_end_date: string;
  created_at: string;
  whatsapp_number?: string;
  donation_info?: string;
};

export type DemoMember = {
  id: string;
  church_id: string;
  full_name: string;
  email: string;
  phone: string;
  status: string;
  role: 'member' | 'leader_cell' | 'leader_dept' | 'admin' | 'pastor' | 'super_admin';
  birth_date?: string;
  baptism_date?: string;
  gender?: 'M' | 'F';
  address?: string;
  department_id?: string;
  cell_id?: string;
  is_verified: boolean;
  created_at: string;
};

export type DemoDepartment = {
  id: string;
  church_id: string;
  name: string;
  description?: string;
  leader?: { full_name: string };
};

export type DemoCell = {
  id: string;
  church_id: string;
  name: string;
  leader_id?: string;
  day_of_week?: string;
  address?: string;
  member_count: number;
};

export type DemoFinance = {
  id: string;
  church_id: string;
  description: string;
  amount: number;
  type: 'tithe' | 'offering' | 'expense' | 'other';
  date: string;
  created_at: string;
};

export type DemoDonationSubmission = {
  id: string;
  church_id: string;
  member_id: string;
  member_name: string;
  amount: number;
  type: 'tithe' | 'offering';
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
};

export type DemoEvent = {
  id: string;
  church_id: string;
  title: string;
  description: string;
  start_time: string;
  location: string;
  image_url?: string;
  confirmations_count: number;
};

export type DemoSchedule = {
  id: string;
  event_id: string;
  member_id: string;
  role: string;
  member?: { full_name: string };
};

export type DemoPost = {
  id: string;
  church_id: string;
  content: string;
  image_url?: string;
  type: 'image' | 'text' | 'anniversary' | 'achievement';
  likes_count: number;
  comments_count: number;
  created_at: string;
  author: { full_name: string; avatar_url: string; role: string };
};

export type DemoChurchGoal = {
  id: string;
  church_id: string;
  title: string;
  description: string;
  target_amount: number;
  current_amount: number;
  image_url: string;
  is_completed: boolean;
};

// ─── Seed Data ────────────────────────────────────────────────────────────────

const SEED_CHURCH: DemoChurch = {
  id: 'demo-church-id',
  name: 'DW Church (Principal)',
  slug: 'dw-church',
  plan_type: 'medium',
  subscription_status: 'active',
  trial_end_date: new Date(Date.now() + 90 * 86400000).toISOString(),
  created_at: new Date().toISOString(),
  whatsapp_number: '+244936964366',
  donation_info: 'Transferência: AO06 0000 0000 0000 0000 0',
};

const SEED_DEPARTMENTS: DemoDepartment[] = [
  { id: 'd1', church_id: 'demo-church-id', name: 'Louvor & Adoração', description: 'Ministério musical da igreja.' },
  { id: 'd2', church_id: 'demo-church-id', name: 'Mídia & Tecnologia', description: 'Som, imagem e transmissão ao vivo.' },
  { id: 'd3', church_id: 'demo-church-id', name: 'Intercessão', description: 'Grupo de oração e guerra espiritual.' },
];

const SEED_CELLS: DemoCell[] = [
  { id: 'c1', church_id: 'demo-church-id', name: 'Célula Esperança', day_of_week: 'Quarta', address: 'Bairro Central', member_count: 8 },
  { id: 'c2', church_id: 'demo-church-id', name: 'Célula Restauração', day_of_week: 'Sexta', address: 'Bairro Norte', member_count: 12 },
];

const SEED_FINANCES: DemoFinance[] = [
  { id: 'f1', church_id: 'demo-church-id', description: 'Dízimos de Março', amount: 150000, type: 'tithe', date: new Date().toISOString(), created_at: new Date().toISOString() },
  { id: 'f2', church_id: 'demo-church-id', description: 'Oferta do Domingo', amount: 45000, type: 'offering', date: new Date().toISOString(), created_at: new Date().toISOString() },
  { id: 'f3', church_id: 'demo-church-id', description: 'Manutenção do Templo', amount: 30000, type: 'expense', date: new Date().toISOString(), created_at: new Date().toISOString() },
];

const SEED_POSTS: DemoPost[] = [
  {
    id: 'p1',
    church_id: 'demo-church-id',
    content: 'Que culto maravilhoso tivemos ontem! Agradecemos a todos que estiveram presentes. Deus é fiel! 🙌',
    image_url: 'https://images.unsplash.com/photo-1438232992991-995b70586361?w=800&q=80',
    type: 'image',
    likes_count: 124,
    comments_count: 8,
    created_at: new Date(Date.now() - 3600000).toISOString(),
    author: { full_name: 'Pr. Carlos Eduardo', avatar_url: '', role: 'pastor' }
  },
  {
    id: 'p2',
    church_id: 'demo-church-id',
    content: 'Parabéns à irmã Sandra pelos seus 10 anos de batismo! Uma vida dedicada ao Senhor. Que Deus continue a abençoá-la. 🎊',
    type: 'anniversary',
    likes_count: 89,
    comments_count: 3,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    author: { full_name: 'Secretaria DW', avatar_url: '', role: 'staff' }
  }
];

const SEED_GOALS: DemoChurchGoal[] = [
  {
    id: 'g1',
    church_id: 'demo-church-id',
    title: 'Nova Sede Administrativa',
    description: 'Estamos construindo o futuro da nossa comunidade com uma nova sede para atendimentos pastorais e grupos pequenos.',
    target_amount: 50000,
    current_amount: 32500,
    image_url: 'https://images.unsplash.com/photo-1544106086-bf19d7abbecf?w=800&q=80',
    is_completed: false
  }
];

const SEED_EVENTS: DemoEvent[] = [
  {
    id: 'e1',
    church_id: 'demo-church-id',
    title: 'Culto de Celebração',
    description: 'Nosso culto semanal de adoração e louvor. Venha encontrar com Deus!',
    start_time: new Date(Date.now() + 3 * 86400000).toISOString(),
    location: 'Templo Principal',
    image_url: 'https://images.unsplash.com/photo-1510154221590-ff63e90a136f?w=800&q=80',
    confirmations_count: 34
  }
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function load<T>(key: string, seed: T[]): T[] {
  try {
    const raw = localStorage.getItem(`demo_${key}`);
    return raw ? JSON.parse(raw) : seed;
  } catch { return seed; }
}

function save<T>(key: string, data: T[]): void {
  try { localStorage.setItem(`demo_${key}`, JSON.stringify(data)); } catch { /* ignore */ }
}

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// ─── Collections ──────────────────────────────────────────────────────────────

export const DemoChurches = {
  getAll(): DemoChurch[] { return load('churches', [SEED_CHURCH]); },
  add(data: Omit<DemoChurch, 'id'>): DemoChurch {
    const list = this.getAll();
    const item: DemoChurch = { ...data, id: uid() };
    list.push(item); save('churches', list);
    return item;
  },
  update(id: string, data: Partial<DemoChurch>): void {
    const list = this.getAll().map(c => c.id === id ? { ...c, ...data } : c);
    save('churches', list);
  }
};

export const DemoMembers = {
  getAll(): DemoMember[] { return load('members', []); },
  add(data: Omit<DemoMember, 'id' | 'created_at'>): DemoMember {
    const list = this.getAll();
    const item: DemoMember = { ...data, id: uid(), created_at: new Date().toISOString() };
    list.unshift(item); save('members', list);
    return item;
  },
  delete(id: string): void {
    save('members', this.getAll().filter(m => m.id !== id));
  }
};

export const DemoDepartments = {
  getAll(): DemoDepartment[] { return load('departments', SEED_DEPARTMENTS); },
  add(name: string, description?: string): DemoDepartment {
    const list = this.getAll();
    const item: DemoDepartment = { id: uid(), church_id: 'demo-church-id', name, description };
    list.push(item); save('departments', list);
    return item;
  },
  delete(id: string): void {
    save('departments', this.getAll().filter(d => d.id !== id));
  }
};

export const DemoCells = {
  getAll(): DemoCell[] { return load('cells', SEED_CELLS); },
  add(data: Omit<DemoCell, 'id'>): DemoCell {
    const list = this.getAll();
    const item: DemoCell = { ...data, id: uid() };
    list.push(item); save('cells', list);
    return item;
  },
  delete(id: string): void {
    save('cells', this.getAll().filter(c => c.id !== id));
  },
  updateMemberCount(id: string, delta: number): void {
    const list = this.getAll().map(c => c.id === id ? { ...c, member_count: Math.max(0, c.member_count + delta) } : c);
    save('cells', list);
  }
};

export const DemoFinances = {
  getAll(): DemoFinance[] { return load('finances', SEED_FINANCES); },
  add(data: Omit<DemoFinance, 'id' | 'created_at'>): DemoFinance {
    const list = this.getAll();
    const item: DemoFinance = { ...data, id: uid(), created_at: new Date().toISOString() };
    list.unshift(item); save('finances', list);
    return item;
  },
  delete(id: string): void {
    save('finances', this.getAll().filter(f => f.id !== id));
  }
};

export const DemoDonations = {
  getAll(): DemoDonationSubmission[] { return load('donations', []); },
  submit(data: Omit<DemoDonationSubmission, 'id' | 'status' | 'created_at'>): void {
    const list = this.getAll();
    list.unshift({ ...data, id: uid(), status: 'pending', created_at: new Date().toISOString() });
    save('donations', list);
  },
  updateStatus(id: string, status: 'approved' | 'rejected'): void {
    const list = this.getAll().map(d => d.id === id ? { ...d, status } : d);
    save('donations', list);
    // When approved, add to finances ledger
    if (status === 'approved') {
      const donation = this.getAll().find(d => d.id === id);
      if (donation) {
        DemoFinances.add({
          church_id: donation.church_id,
          description: `${donation.type === 'tithe' ? 'Dízimo' : 'Oferta'} de ${donation.member_name}`,
          amount: donation.amount,
          type: donation.type,
          date: new Date().toISOString(),
        });
      }
    }
  }
};

export const DemoEvents = {
  getAll(): DemoEvent[] { return load('events', SEED_EVENTS); },
  add(data: Omit<DemoEvent, 'id'>): DemoEvent {
    const list = this.getAll();
    const item: DemoEvent = { ...data, id: uid() };
    list.unshift(item); save('events', list);
    return item;
  },
  confirmAttendance(id: string): void {
    const list = this.getAll().map(e => e.id === id ? { ...e, confirmations_count: (e.confirmations_count || 0) + 1 } : e);
    save('events', list);
  },
  delete(id: string): void {
    save('events', this.getAll().filter(e => e.id !== id));
  }
};

export const DemoSchedules = {
  getAll(): DemoSchedule[] { return load('schedules', []); },
  add(data: Omit<DemoSchedule, 'id'>): DemoSchedule {
    const list = this.getAll();
    const item: DemoSchedule = { ...data, id: uid() };
    list.push(item); save('schedules', list);
    return item;
  },
  delete(id: string): void {
    save('schedules', this.getAll().filter(s => s.id !== id));
  }
};

export const DemoPosts = {
  getAll(): DemoPost[] { return load('posts', SEED_POSTS); },
  add(data: Omit<DemoPost, 'id' | 'created_at' | 'likes_count' | 'comments_count'>): DemoPost {
    const list = this.getAll();
    const item: DemoPost = { ...data, id: uid(), created_at: new Date().toISOString(), likes_count: 0, comments_count: 0 };
    list.unshift(item); save('posts', list);
    return item;
  },
  like(id: string): void {
    const list = this.getAll().map(p => p.id === id ? { ...p, likes_count: p.likes_count + 1 } : p);
    save('posts', list);
  }
};

export const DemoGoals = {
  getAll(): DemoChurchGoal[] { return load('goals', SEED_GOALS); },
  update(id: string, amount: number): void {
    const list = this.getAll().map(g => g.id === id ? { ...g, current_amount: g.current_amount + amount } : g);
    save('goals', list);
  }
};

export const DemoChurchRequests = {
  getAll(): any[] { return load('church_requests', []); },
  add(data: any): void {
    const list = this.getAll();
    list.unshift({ ...data, id: uid(), status: 'pending', created_at: new Date().toISOString() });
    save('church_requests', list);
  },
  updateStatus(id: string, status: string): void {
    const list = this.getAll().map(r => r.id === id ? { ...r, status } : r);
    save('church_requests', list);
    if (status === 'approved') {
      const req = list.find(r => r.id === id);
      if (req) {
        DemoChurches.add({
          name: req.church_name,
          slug: req.church_name.toLowerCase().replace(/\s+/g, '-'),
          plan_type: req.plan_type || 'small',
          subscription_status: 'active',
          trial_end_date: new Date(Date.now() + 90 * 86400000).toISOString(),
          created_at: new Date().toISOString(),
        });
      }
    }
  }
};

export const DemoStore = {
  resetAll(): void { localStorage.clear(); window.location.reload(); }
};
