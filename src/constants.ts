import { Transaction } from './types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    date: '2024-03-28',
    type: 'Saída',
    category: 'Bobinas Kraft',
    description: 'Compra de Bobinas Kraft (10t)',
    amount: 15400.00,
    status: 'Pago'
  },
  {
    id: '2',
    date: '2024-03-27',
    type: 'Entrada',
    category: 'Venda de Caixas Personalizadas',
    description: 'Faturamento Cliente ABC - Caixas de Papelão',
    amount: 45000.00,
    status: 'Pago'
  },
  {
    id: '3',
    date: '2024-03-26',
    type: 'Saída',
    category: 'Cola de Amido',
    description: 'Abastecimento de Cola de Amido',
    amount: 3200.00,
    status: 'Pendente'
  },
  {
    id: '4',
    date: '2024-03-25',
    type: 'Saída',
    category: 'Salários Fábrica',
    description: 'Salários Fábrica - Março',
    amount: 28500.00,
    status: 'Pago'
  },
  {
    id: '5',
    date: '2024-03-24',
    type: 'Saída',
    category: 'Fretes',
    description: 'Combustível Frota de Camiões',
    amount: 4800.00,
    status: 'Pago'
  },
  {
    id: '6',
    date: '2024-03-23',
    type: 'Saída',
    category: 'Aluguer do Galpão',
    description: 'Aluguer do Galpão Industrial',
    amount: 12000.00,
    status: 'Pago'
  },
  {
    id: '7',
    date: '2024-03-22',
    type: 'Saída',
    category: 'Tintas',
    description: 'Tintas para Impressão',
    amount: 2100.00,
    status: 'Pago'
  },
  {
    id: '8',
    date: '2024-03-21',
    type: 'Saída',
    category: 'Salários Fábrica',
    description: 'Encargos Sociais (FGTS/INSS)',
    amount: 9400.00,
    status: 'Pendente'
  },
  {
    id: '9',
    date: '2024-03-20',
    type: 'Saída',
    category: 'Energia Industrial',
    description: 'Energia Industrial - Mês Anterior',
    amount: 7800.00,
    status: 'Pago'
  },
  {
    id: '10',
    date: '2024-03-19',
    type: 'Entrada',
    category: 'Venda de Aparas/Reciclagem',
    description: 'Venda de Aparas de Papelão',
    amount: 32000.00,
    status: 'Pago'
  }
];
