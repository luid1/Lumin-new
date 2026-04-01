import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// In-memory mock database for transactions
let transactions = [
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
    amount: 1200.00,
    status: 'Pago'
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/transacoes', (req, res) => {
    res.json(transactions);
  });

  app.post('/api/transacoes', (req, res) => {
    const newTransaction = {
      ...req.body,
      id: Math.random().toString(36).substr(2, 9)
    };
    transactions.unshift(newTransaction);
    res.status(201).json(newTransaction);
  });

  app.put('/api/transacoes/:id', (req, res) => {
    const { id } = req.params;
    const index = transactions.findIndex(t => t.id === id);
    if (index !== -1) {
      transactions[index] = { ...transactions[index], ...req.body };
      res.json(transactions[index]);
    } else {
      res.status(404).json({ error: 'Transação não encontrada' });
    }
  });

  app.delete('/api/transacoes/:id', (req, res) => {
    const { id } = req.params;
    transactions = transactions.filter(t => t.id !== id);
    res.status(204).send();
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
