import { Story, Post, Member, Metric, Activity } from './types';

export const STORIES: Story[] = [
  { id: '1', name: 'Your Story', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop' },
  { id: '2', name: 'Sunday Live', imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop', isLive: true },
  { id: '3', name: 'Youth', imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop' },
  { id: '4', name: 'Outreach', imageUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop' },
  { id: '5', name: 'Worship', imageUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=150&h=150&fit=crop' },
];

export const POSTS: Post[] = [
  {
    id: '1',
    author: {
      name: 'My Church',
      campus: 'DOWNTOWN CAMPUS',
      imageUrl: 'https://images.unsplash.com/photo-1544427928-c49cdfebf139?w=100&h=100&fit=crop',
    },
    type: 'image',
    content: 'What an incredible night of worship! Thank you to everyone who joined us for our seasonal encounter night. The atmosphere was truly special. ✨',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
    likes: 1204,
    comments: 48,
    timestamp: '2 HOURS AGO',
  },
  {
    id: '2',
    author: {
      name: 'Events & Community',
      campus: 'ANNOUNCEMENT',
      imageUrl: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=100&h=100&fit=crop',
    },
    type: 'announcement',
    content: 'Join us this Saturday as we pack supplies for local schools. Every hand counts!',
    likes: 342,
    comments: 12,
    timestamp: '5 HOURS AGO',
  },
];

export const MEMBERS: Member[] = [
  { id: '1', name: 'Gabriel Mendonça', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop', status: 'Batizado', department: 'Líder de Mídia', isVerified: true },
  { id: '2', name: 'Ana Clara Souza', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop', status: 'Obreira', department: 'Louvor' },
  { id: '3', name: 'Lucas Oliveira', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop', status: 'Novo Convertido', department: 'Célula Sul' },
  { id: '4', name: 'Juliana Vieira', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop', status: 'Batizada', department: 'Intercessão' },
];

export const METRICS: Metric[] = [
  { label: 'TOTAL MEMBERS', value: '1,284', change: '+12% this month', trend: 'up', icon: 'Users', color: 'primary' },
  { label: 'FINANÇAS (MÊS)', value: '$42.5k', change: 'Target: $45k', trend: 'up', icon: 'DollarSign', color: 'secondary' },
  { label: 'PRESENÇA SEMANAL', value: '892', change: 'Stable vs last week', trend: 'stable', icon: 'Church', color: 'tertiary' },
  { label: 'GROWTH RATE', value: '8.4%', change: 'Peak growth period', trend: 'up', icon: 'Zap', color: 'error' },
];

export const ACTIVITIES: Activity[] = [
  { id: '1', user: { name: 'Sarah Jenkins', imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' }, action: 'joined the', target: "'Alpha' Cell Group", timestamp: '14 minutes ago', location: 'North Campus' },
  { id: '2', user: { name: 'Missions Fund', imageUrl: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=100&h=100&fit=crop' }, action: 'New donation received:', target: '$1,200.00', timestamp: '2 hours ago', location: 'Missions Fund' },
  { id: '3', user: { name: 'Pastor David', imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' }, action: 'updated the', target: 'Sunday Service schedule', timestamp: '5 hours ago', location: 'Main Hall' },
];

export const SAAS_PLANS = [
  {
    id: 'small',
    name: 'Plano Pequeno',
    price: '30.000 Kz',
    period: 'por 3 meses',
    trial: 'Acesso imediato',
    memberLimit: 100,
    features: ['Funcionalidades Básicas', 'Restrições Moderadas', 'Privilégios Limitados'],
    description: 'Ideal para igrejas em crescimento que buscam organização essencial.',
    color: 'primary',
  },
  {
    id: 'medium',
    name: 'Plano Médio',
    price: '50.000 Kz',
    period: 'por 3 meses',
    trial: 'Acesso imediato',
    memberLimit: 400,
    features: ['Funcionalidades Avançadas', 'Menos Restrições', 'Privilégios Adicionais'],
    description: 'Planeamento completo para ministérios estruturados e em expansão.',
    color: 'secondary',
  },
  {
    id: 'large',
    name: 'Plano Grande',
    price: '100.000 Kz',
    period: 'por 3 meses',
    trial: 'Acesso total de elite',
    memberLimit: 999999,
    features: ['Acesso Completo', 'Sem Restrições', 'Privilégios Máximos'],
    description: 'Gestão de alta performance sem limites para grandes comunidades.',
    color: 'tertiary',
  },
];
