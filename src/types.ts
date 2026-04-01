export type TransactionType = 'Entrada' | 'Saída';
export type TransactionStatus = 'Pago' | 'Pendente';

export const ENTRADA_CATEGORIES = [
  'Venda de Caixas Personalizadas',
  'Venda de Chapas',
  'Venda de Aparas/Reciclagem'
] as const;

export const SAIDA_CATEGORIES = [
  'Bobinas Kraft',
  'Papel Reciclado',
  'Cola de Amido',
  'Tintas',
  'Clichês',
  'Facas de Corte',
  'Energia Industrial',
  'Salários Fábrica',
  'Fretes',
  'Aluguer do Galpão'
] as const;

export type Category = typeof ENTRADA_CATEGORIES[number] | typeof SAIDA_CATEGORIES[number];

export interface Transaction {
  id: string;
  date: string;
  type: TransactionType;
  category: Category;
  description: string;
  amount: number;
  status: TransactionStatus;
}

export interface SummaryData {
  monthlyIncome: number;
  operationalExpenses: number;
  personnelCosts: number;
  netBalance: number;
}
