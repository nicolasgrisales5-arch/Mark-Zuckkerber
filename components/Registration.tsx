
import React, { useState } from 'react';

interface RegistrationProps {
  onRegister: (name: string) => void;
}

export const Registration: React.FC<RegistrationProps> = ({ onRegister }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length >= 2) {
      onRegister(name.trim());
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-8 md:p-12 shadow-2xl animate-in fade-in zoom-in-95 duration-700 max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="inline-block p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 mb-4">
          <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">Acceso al Sistema</h2>
        <p className="text-slate-400 mt-2 font-mono text-sm">Identifíquese para comenzar la evaluación de IA.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs font-mono text-slate-500 uppercase mb-2 tracking-widest">Nombre del Investigador</label>
          <input
            autoFocus
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Alan Turing"
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
            maxLength={20}
          />
        </div>

        <button
          type="submit"
          disabled={name.trim().length < 2}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-blue-500/25 uppercase tracking-widest text-sm"
        >
          Iniciar Simulación
        </button>
      </form>

      <p className="mt-8 text-center text-slate-600 text-[10px] font-mono leading-relaxed">
        ADVERTENCIA: Esta sesión de 30 niveles evaluará su comprensión profunda de redes neuronales, ética y arquitecturas SOTA.
      </p>
    </div>
  );
};
