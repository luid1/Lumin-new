import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Wallet, TrendingUp, Users, PieChart, LogOut, Package, Factory, Truck, Settings, RefreshCw, Box, Recycle, Droplets } from 'lucide-react';
import SummaryCard from './SummaryCard';
import TabelaFinanceira from './TabelaFinanceira';
import TransactionModal from './TransactionModal';
import { Transaction, SummaryData } from '../types';
import { cn, formatCurrency } from '../lib/utils';

export default function Dashboard() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/transacoes');
      const data = await response.json();
      setTransactions(data);
    } catch (error) {
      console.error('Erro ao carregar transações:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const summary: SummaryData = transactions.reduce((acc, t) => {
    const amount = Number(t.amount);
    if (t.type === 'Entrada') {
      acc.monthlyIncome += amount;
      acc.netBalance += amount;
    } else {
      acc.operationalExpenses += amount;
      acc.netBalance -= amount;
      if (t.category.includes('Pessoal')) {
        acc.personnelCosts += amount;
      }
    }
    return acc;
  }, {
    monthlyIncome: 0,
    operationalExpenses: 0,
    personnelCosts: 0,
    netBalance: 0
  });

  const handleAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este registro?')) {
      try {
        await fetch(`/api/transacoes/${id}`, { method: 'DELETE' });
        setTransactions(prev => prev.filter(t => t.id !== id));
      } catch (error) {
        console.error('Erro ao excluir:', error);
      }
    }
  };

  const handleModalSubmit = async (data: any) => {
    try {
      if (editingTransaction) {
        const response = await fetch(`/api/transacoes/${editingTransaction.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const updated = await response.json();
        setTransactions(prev => prev.map(t => t.id === updated.id ? updated : t));
      } else {
        const response = await fetch('/api/transacoes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const created = await response.json();
        setTransactions(prev => [created, ...prev]);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Erro ao salvar:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuth');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              <Factory className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Elite Lab ERP</h1>
              <p className="text-sm text-slate-400">Gestão Financeira • Fábrica de Papelão</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={fetchTransactions}
              className="p-2 rounded-lg bg-slate-900 border border-purple-500/20 text-slate-400 hover:text-purple-400 transition-colors"
              title="Atualizar Dados"
            >
              <RefreshCw className={cn("w-5 h-5", loading && "animate-spin")} />
            </button>
            <button className="p-2 rounded-lg bg-slate-900 border border-purple-500/20 text-slate-400 hover:text-purple-400 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 transition-all font-medium text-sm"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        </header>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <SummaryCard 
            title="Entradas Mensais" 
            value={summary.monthlyIncome} 
            icon={TrendingUp} 
            trend="+12.5%"
            delay={0.1}
          />
          <SummaryCard 
            title="Despesas Operacionais" 
            value={summary.operationalExpenses} 
            icon={Wallet} 
            isNegative
            delay={0.2}
          />
          <SummaryCard 
            title="Custos de Pessoal" 
            value={summary.personnelCosts} 
            icon={Users} 
            delay={0.3}
          />
          <SummaryCard 
            title="Saldo Líquido" 
            value={summary.netBalance} 
            icon={PieChart} 
            delay={0.4}
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Box, label: 'Caixas', color: 'text-purple-400' },
            { icon: Recycle, label: 'Reciclagem', color: 'text-blue-400' },
            { icon: Droplets, label: 'Insumos', color: 'text-emerald-400' },
            { icon: Truck, label: 'Logística', color: 'text-amber-400' },
          ].map((item, i) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + (i * 0.1) }}
              className="elite-card p-4 flex flex-col items-center justify-center gap-2 hover:bg-purple-500/10 transition-all group"
            >
              <item.icon className={cn("w-6 h-6 group-hover:scale-110 transition-transform", item.color)} />
              <span className="text-xs font-semibold text-slate-300">{item.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Main Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <TabelaFinanceira 
            transactions={transactions} 
            onEdit={handleEdit}
            onDelete={handleDelete}
            onAdd={handleAdd}
          />
        </motion.div>

        {/* Modal */}
        <TransactionModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleModalSubmit}
          initialData={editingTransaction}
        />

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-600 text-xs">
          <p>© 2024 Elite Lab Financial Systems • Fábrica de Papelão S.A.</p>
          <p className="mt-1">Ambiente de Alta Performance • Versão 2.4.0-stable</p>
        </footer>
      </div>
    </div>
  );
}
