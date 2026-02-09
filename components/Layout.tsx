
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 tracking-tighter uppercase italic">
          Ascenso Mental IA
        </h1>
        <p className="text-slate-400 mt-2 font-mono text-sm uppercase tracking-widest">
          La prueba definitiva de inteligencia
        </p>
      </header>
      <main className="w-full max-w-2xl">
        {children}
      </main>
      <footer className="mt-12 text-slate-500 text-xs font-mono uppercase tracking-widest">
        Impulsado por Gemini 3 Flash • Diseñado para Ingenieros
      </footer>
    </div>
  );
};
