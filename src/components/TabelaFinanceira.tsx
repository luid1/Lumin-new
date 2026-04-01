import React, { useState } from 'react';
import { Transaction, Category } from '../types';
import { cn, formatCurrency } from '../lib/utils';
import { Search, Filter, ArrowUpCircle, ArrowDownCircle, Edit2, Trash2, PlusCircle } from 'lucide-react';

interface TabelaFinanceiraProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export default function TabelaFinanceira({ transactions, onEdit, onDelete, onAdd }: TabelaFinanceiraProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('Todas');

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'Todas' || t.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(transactions.map(t => t.category)));

  return (
    <div className="elite-card p-6 overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold text-purple-400 flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Planilha Mestra Dinâmica
          </h2>
          <button 
            onClick={onAdd}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-[0_0_10px_rgba(168,85,247,0.3)]"
          >
            <PlusCircle className="w-4 h-4" />
            Novo Registro
          </button>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Pesquisar descrição..."
              className="elite-input pl-10 w-full sm:w-64 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select
            className="elite-input text-sm"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="Todas">Todas as Categorias</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-purple-500/20 text-slate-400 text-sm uppercase tracking-wider">
              <th className="px-4 py-3 font-medium">Data</th>
              <th className="px-4 py-3 font-medium">Tipo</th>
              <th className="px-4 py-3 font-medium">Categoria</th>
              <th className="px-4 py-3 font-medium">Descrição</th>
              <th className="px-4 py-3 font-medium text-right">Valor Bruto</th>
              <th className="px-4 py-3 font-medium text-center">Status</th>
              <th className="px-4 py-3 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-purple-500/10">
            {filteredTransactions.map((t) => (
              <tr key={t.id} className="hover:bg-purple-500/5 transition-colors group">
                <td className="px-4 py-4 text-sm text-slate-400">{t.date}</td>
                <td className="px-4 py-4">
                  <span className={cn(
                    "flex items-center gap-1.5 text-sm font-medium",
                    t.type === 'Entrada' ? "text-emerald-400" : "text-rose-400"
                  )}>
                    {t.type === 'Entrada' ? <ArrowUpCircle className="w-4 h-4" /> : <ArrowDownCircle className="w-4 h-4" />}
                    {t.type}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <span className="px-2 py-1 rounded-md bg-slate-800 text-xs text-purple-300 border border-purple-500/20 truncate max-w-[150px] inline-block">
                    {t.category}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-slate-200">{t.description}</td>
                <td className="px-4 py-4 text-sm font-mono text-right text-slate-200">
                  {formatCurrency(t.amount)}
                </td>
                <td className="px-4 py-4 text-center">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-[10px] uppercase font-bold tracking-tighter",
                    t.status === 'Pago' 
                      ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" 
                      : "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                  )}>
                    {t.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => onEdit(t)}
                      className="p-1.5 rounded-md bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-colors"
                      title="Editar"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onDelete(t.id)}
                      className="p-1.5 rounded-md bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition-colors"
                      title="Excluir"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredTransactions.length === 0 && (
          <div className="py-12 text-center text-slate-500">
            Nenhum registo encontrado para os filtros aplicados.
          </div>
        )}
      </div>
    </div>
  );
}
