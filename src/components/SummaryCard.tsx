import React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { cn, formatCurrency } from '../lib/utils';

interface SummaryCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  trend?: string;
  isNegative?: boolean;
  delay?: number;
}

export default function SummaryCard({ title, value, icon: Icon, trend, isNegative, delay = 0 }: SummaryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="elite-card p-6 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon className="w-16 h-16 text-purple-400" />
      </div>
      
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
          <Icon className="w-5 h-5 text-purple-400" />
        </div>
        <h3 className="text-sm font-medium text-slate-400">{title}</h3>
      </div>
      
      <div className="flex flex-col">
        <span className={cn(
          "text-2xl font-bold tracking-tight",
          isNegative ? "text-rose-400" : "text-slate-100"
        )}>
          {formatCurrency(value)}
        </span>
        
        {trend && (
          <span className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
            {trend} em relação ao mês anterior
          </span>
        )}
      </div>
      
      <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 w-full transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
    </motion.div>
  );
}
