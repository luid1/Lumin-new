import React from 'react';
import { useForm } from 'react-hook-form';
import { X, Save, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Transaction, ENTRADA_CATEGORIES, SAIDA_CATEGORIES } from '../types';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: Transaction | null;
}

export default function TransactionModal({ isOpen, onClose, onSubmit, initialData }: TransactionModalProps) {
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({
    defaultValues: initialData || {
      type: 'Saída',
      date: new Date().toISOString().split('T')[0],
      status: 'Pago',
      amount: 0,
      description: '',
      category: SAIDA_CATEGORIES[0]
    }
  });

  const type = watch('type');

  React.useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({
        type: 'Saída',
        date: new Date().toISOString().split('T')[0],
        status: 'Pago',
        amount: 0,
        description: '',
        category: SAIDA_CATEGORIES[0]
      });
    }
  }, [initialData, reset]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-lg elite-card p-6 relative"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Save className="w-5 h-5 text-purple-400" />
            {initialData ? 'Editar Registro' : 'Novo Registro Financeiro'}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-400 uppercase tracking-wider">Tipo</label>
                <select 
                  {...register('type')}
                  className="elite-input w-full"
                >
                  <option value="Entrada">Entrada</option>
                  <option value="Saída">Saída</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-400 uppercase tracking-wider">Data</label>
                <input 
                  type="date"
                  {...register('date', { required: true })}
                  className="elite-input w-full"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-400 uppercase tracking-wider">Categoria</label>
              <select 
                {...register('category', { required: true })}
                className="elite-input w-full"
              >
                {type === 'Entrada' 
                  ? ENTRADA_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)
                  : SAIDA_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)
                }
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-400 uppercase tracking-wider">Descrição</label>
              <input 
                type="text"
                {...register('description', { required: true })}
                placeholder="Ex: Compra de Bobinas Kraft"
                className="elite-input w-full"
              />
              {errors.description && <span className="text-[10px] text-rose-400">Campo obrigatório</span>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-400 uppercase tracking-wider">Valor (R$)</label>
                <input 
                  type="number"
                  step="0.01"
                  {...register('amount', { required: true, min: 0.01 })}
                  className="elite-input w-full"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-400 uppercase tracking-wider">Status</label>
                <select 
                  {...register('status')}
                  className="elite-input w-full"
                >
                  <option value="Pago">Pago</option>
                  <option value="Pendente">Pendente</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 transition-colors font-medium"
              >
                Cancelar
              </button>
              <button 
                type="submit"
                className="flex-1 elite-button"
              >
                {initialData ? 'Guardar Alterações' : 'Adicionar Registo'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
