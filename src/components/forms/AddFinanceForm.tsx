import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { DemoFinances, DemoMembers } from '../../lib/demoStore';

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true';

interface AddFinanceFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const AddFinanceForm: React.FC<AddFinanceFormProps> = ({ onSuccess, onCancel }) => {
  const { profile } = useAuth();
  const [formData, setFormData] = useState({
    amount: '',
    type: 'offering',
    description: '',
    member_id: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [members, setMembers] = useState<any[]>([]);

  // Fetch members (demo or real)
  React.useEffect(() => {
    if (DEMO_MODE) {
      setMembers(DemoMembers.getAll());
    } else if (profile?.church_id) {
      supabase
        .from('members')
        .select('id, full_name')
        .eq('church_id', profile.church_id)
        .order('full_name')
        .then(({ data }) => {
          if (data) setMembers(data);
        });
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (DEMO_MODE) {
        const selectedMember = members.find(m => m.id === formData.member_id);
        DemoFinances.add({
          church_id: 'demo-church-id',
          description: formData.description || formData.type,
          type: formData.type as any,
          amount: parseFloat(formData.amount),
          date: formData.date,
          member: selectedMember ? { full_name: selectedMember.full_name } : undefined,
        });
        onSuccess();
        return;
      }

      const { error } = await supabase
        .from('finances')
        .insert({
          ...formData,
          amount: parseFloat(formData.amount),
          member_id: formData.member_id === '' ? null : formData.member_id,
          church_id: profile?.church_id,
        });

      if (error) throw error;
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">Valor (Kz)</label>
          <input
            type="number"
            step="0.01"
            required
            className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-primary outline-none"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          />
        </div>
        <div>
          <label className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">Tipo</label>
          <select
            className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-primary outline-none appearance-none"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          >
            <option value="tithe">Dízimo</option>
            <option value="offering">Oferta</option>
            <option value="donation">Doação</option>
            <option value="expense">Despesa (Saída)</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">Membro (Opcional)</label>
          <select
            className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-primary outline-none appearance-none"
            value={formData.member_id}
            onChange={(e) => setFormData({ ...formData, member_id: e.target.value })}
          >
            <option value="">Geral / Não identificado</option>
            {members.map(m => (
              <option key={m.id} value={m.id}>{m.full_name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">Data</label>
          <input
            type="date"
            required
            className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-primary outline-none"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </div>
        <div>
          <label className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">Descrição</label>
          <textarea
            className="w-full bg-surface-container-high border-none rounded-xl py-3 px-4 text-white focus:ring-2 focus:ring-primary outline-none min-h-[80px]"
            placeholder="Observações do registro..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>
      </div>

      {error && <div className="text-error text-sm text-center">{error}</div>}

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-surface-container-highest text-white font-bold py-3 rounded-xl hover:bg-surface-bright transition-all"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-primary text-on-primary font-bold py-3 rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50"
        >
          {loading ? 'Processando...' : 'Salvar Registro'}
        </button>
      </div>
    </form>
  );
};
