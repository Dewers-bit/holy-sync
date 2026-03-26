import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Check } from 'lucide-react';
import { DemoMembers, DemoDepartments, DemoCells } from '../../lib/demoStore';
import { SAAS_PLANS } from '../../constants';

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true';

interface AddMemberFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const AddMemberForm: React.FC<AddMemberFormProps> = ({ onSuccess, onCancel }) => {
  const { profile } = useAuth();
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    status: 'Novo Convertido',
    role: 'member',
    birth_date: '',
    baptism_date: '',
    gender: 'M' as 'M' | 'F',
    address: '',
    department_id: '',
    cell_id: '',
  });
  const [departments, setDepartments] = useState<any[]>([]);
  const [cells, setCells] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (DEMO_MODE) {
      setDepartments(DemoDepartments.getAll());
      setCells(DemoCells.getAll());
    }
  }, []);

  const filteredDepartments = formData.cell_id 
    ? departments.filter(d => d.cell_id === formData.cell_id)
    : departments;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const planId = profile?.church?.plan_type || 'small';
    const plan = SAAS_PLANS.find(p => p.id === planId) || SAAS_PLANS[0];

    try {
      if (DEMO_MODE) {
        const currentMembersCount = DemoMembers.getAll().length;
        if (currentMembersCount >= plan.memberLimit) {
           throw new Error(`Limite de membros atingido para o ${plan.name} (${plan.memberLimit}). Faça upgrade para adicionar mais.`);
        }
        DemoMembers.add({ ...formData, church_id: 'demo-church-id', is_verified: false });
        onSuccess();
        return;
      }

      const { count } = await supabase
        .from('members')
        .select('*', { count: 'exact', head: true })
        .eq('church_id', profile?.church_id);

      if (count !== null && count >= plan.memberLimit) {
        throw new Error(`Limite de membros atingido (${plan.memberLimit}). Faça upgrade.`);
      }

      const { error } = await supabase
        .from('members')
        .insert({ ...formData, church_id: profile?.church_id });

      if (error) throw error;
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 py-2">
      
      {/* Informações Pessoais */}
      <div className="space-y-4">
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary opacity-60 border-b border-white/5 pb-2">Informações Pessoais</h4>
        
        <div>
          <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2 block ml-1">Nome Completo</label>
          <input
            type="text"
            required
            className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-primary outline-none transition-all placeholder:font-medium"
            placeholder="Ex: João Silva"
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2 block ml-1">Email</label>
            <input
              type="email"
              className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-primary outline-none"
              placeholder="email@membro.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div>
            <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2 block ml-1">Telefone</label>
            <input
              type="tel"
              className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-primary outline-none"
              placeholder="+244 9..."
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Eclesiástico */}
      <div className="space-y-4">
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary opacity-60 border-b border-white/5 pb-2">Eclesiástico</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2 block ml-1">Status Ministerial</label>
            <select
              className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-secondary outline-none appearance-none font-bold"
              value={formData.status}
              onChange={(e) => {
                const val = e.target.value;
                setFormData({ 
                  ...formData, 
                  status: val,
                  // Auto-set role if leader is selected in status
                  role: val === 'Líder de Célula' ? 'leader_cell' : 
                        val === 'Líder de Departamento' ? 'leader_dept' : 
                        formData.role
                });
              }}
            >
              <option value="Novo Convertido">Novo Convertido</option>
              <option value="Membro Comum">Membro Comum</option>
              <option value="Batizado">Batizado</option>
              <option value="Obreiro/a">Obreiro/a</option>
              <option value="Líder de Célula">Líder de Célula</option>
              <option value="Líder de Departamento">Líder de Departamento</option>
              <option value="Pastor">Pastor</option>
              <option value="Visitante">Visitante</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2 block ml-1">Nível de Acesso (App)</label>
            <select
              className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-secondary outline-none appearance-none font-bold"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <option value="member">Acesso Membro (Básico)</option>
              <option value="leader_cell">Acesso Líder (Célula)</option>
              <option value="leader_dept">Acesso Líder (Depto/Ministério)</option>
            </select>
          </div>
        </div>

        {/* Agrupamento: Célula e Departamento Relacionados */}
        <div className="bg-white/[0.02] p-6 rounded-[2rem] border border-white/5 space-y-4">
           <div>
             <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-3 block">1. Selecione a Célula</label>
             <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, cell_id: '', department_id: ''})}
                  className={`py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${!formData.cell_id ? 'bg-primary text-on-primary border-primary shadow-lg shadow-primary/20' : 'bg-surface-container-high text-on-surface-variant border-white/5 hover:bg-white/5'}`}
                >
                  Nenhuma
                </button>
                {cells.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFormData({...formData, cell_id: c.id, department_id: ''})}
                    className={`py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all truncate flex items-center justify-center gap-2 ${formData.cell_id === c.id ? 'bg-primary text-on-primary border-primary shadow-lg shadow-primary/20 scale-105' : 'bg-surface-container-high text-on-surface-variant border-white/5 hover:bg-white/5'}`}
                  >
                    {formData.cell_id === c.id && <Check size={12} />}
                    {c.name}
                  </button>
                ))}
             </div>
           </div>

           <div>
             <label className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] mb-3 block">2. Departamento Vinculado</label>
             <select
               className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-secondary outline-none appearance-none font-bold"
               value={formData.department_id}
               onChange={(e) => setFormData({ ...formData, department_id: e.target.value })}
             >
               <option value="">Nenhum Departamento</option>
               {filteredDepartments.map(d => (
                 <option key={d.id} value={d.id}>{d.name} {formData.cell_id ? '' : '(Geral)'}</option>
               ))}
             </select>
             {formData.cell_id && filteredDepartments.length === 0 && (
               <p className="text-[9px] text-on-surface-variant/40 mt-2 italic font-medium">Nenhum departamento vinculado a esta célula.</p>
             )}
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2 block ml-1">Nascimento</label>
          <input
            type="date"
            className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-primary outline-none font-bold"
            value={formData.birth_date}
            onChange={(e) => setFormData({ ...formData, birth_date: e.target.value })}
          />
        </div>
        <div>
          <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2 block ml-1">Sexo</label>
          <select
            className="w-full bg-surface-container-low border border-white/5 rounded-2xl py-4 px-5 text-white focus:ring-2 focus:ring-primary outline-none appearance-none font-bold"
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value as 'M' | 'F' })}
          >
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
          </select>
        </div>
      </div>

      {error && <div className="p-4 bg-error/10 border border-error/20 rounded-2xl text-error text-[10px] font-black uppercase text-center tracking-widest">{error}</div>}

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-white/5 text-white font-black py-5 rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest text-xs"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-primary text-on-primary font-black py-5 rounded-2xl hover:bg-primary/90 transition-all shadow-2xl shadow-primary/20 disabled:opacity-50 uppercase tracking-widest text-xs"
        >
          {loading ? 'Processando...' : 'Finalizar Cadastro'}
        </button>
      </div>
    </form>
  );
};
