import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, User, Factory, ShieldCheck } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de autenticação
    if (username === 'admin' && password === 'admin') {
      localStorage.setItem('isAuth', 'true');
      navigate('/dashboard');
    } else {
      setError('Credenciais inválidas. Tente admin/admin');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/20 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md elite-card p-8 relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.4)] mb-4">
            <Factory className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Elite Lab ERP</h1>
          <p className="text-slate-400 text-sm mt-1">Acesso Restrito à Fábrica</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-purple-400 uppercase tracking-widest ml-1">Utilizador</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                className="elite-input w-full pl-10"
                placeholder="Ex: admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-purple-400 uppercase tracking-widest ml-1">Palavra-passe</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="password"
                className="elite-input w-full pl-10"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-rose-400 text-xs font-medium text-center"
            >
              {error}
            </motion.p>
          )}

          <button type="submit" className="elite-button w-full flex items-center justify-center gap-2 py-3">
            <ShieldCheck className="w-5 h-5" />
            Entrar no Sistema
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-purple-500/10 text-center">
          <p className="text-slate-500 text-xs">
            Esqueceu-se do acesso? Contacte o administrador de TI.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
