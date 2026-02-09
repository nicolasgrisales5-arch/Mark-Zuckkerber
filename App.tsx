
import React, { useState, useCallback } from 'react';
import { Layout } from './components/Layout';
import { QuestionCard } from './components/QuestionCard';
import { Registration } from './components/Registration';
import { Difficulty, GameState } from './types';
import { fetchAllQuestions } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    userName: '',
    score: 0,
    questions: [],
    currentQuestionIndex: 0,
    isGameOver: false,
    isLoading: false,
    isRegistered: false,
    history: []
  });

  const handleRegister = async (name: string) => {
    setState(prev => ({ ...prev, userName: name, isRegistered: true, isLoading: true }));
    try {
      const allQuestions = await fetchAllQuestions();
      setState(prev => ({
        ...prev,
        questions: allQuestions,
        isLoading: false
      }));
    } catch (error) {
      console.error("Fallo al cargar la sesión", error);
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const handleAnswer = (selectedIndex: number) => {
    const currentQuestion = state.questions[state.currentQuestionIndex];
    const isCorrect = selectedIndex === currentQuestion.correctAnswer;
    
    const difficultyMultipliers = {
      [Difficulty.BEGINNER]: 100,
      [Difficulty.INTERMEDIATE]: 200,
      [Difficulty.ADVANCED]: 300,
      [Difficulty.EXPERT]: 500,
    };
    
    const points = isCorrect ? difficultyMultipliers[currentQuestion.difficulty] : 0;
    const nextQuestionIndex = state.currentQuestionIndex + 1;

    setState(prev => ({
      ...prev,
      score: prev.score + points,
      history: [...prev.history, { question: currentQuestion.text, isCorrect }]
    }));

    setTimeout(() => {
      if (nextQuestionIndex < state.questions.length) {
        setState(prev => ({ ...prev, currentQuestionIndex: nextQuestionIndex }));
      } else {
        setState(prev => ({ ...prev, isGameOver: true }));
      }
    }, 500);
  };

  const downloadResults = () => {
    const accuracy = Math.round((state.history.filter(h => h.isCorrect).length / state.questions.length) * 100);
    let report = `REPORTE DE SIMULACIÓN - ASCENSO MENTAL IA\n`;
    report += `==========================================\n`;
    report += `Investigador: ${state.userName}\n`;
    report += `Puntuación Total: ${state.score}\n`;
    report += `Precisión: ${accuracy}%\n`;
    report += `==========================================\n\n`;
    report += `DETALLE DE PREGUNTAS:\n`;
    state.history.forEach((item, idx) => {
      report += `${idx + 1}. [${item.isCorrect ? 'CORRECTO' : 'INCORRECTO'}] ${item.question}\n`;
    });

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Resultados_IA_${state.userName}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const restartGame = () => {
    setState({
      userName: '',
      score: 0,
      questions: [],
      currentQuestionIndex: 0,
      isGameOver: false,
      isLoading: false,
      isRegistered: false,
      history: []
    });
  };

  if (!state.isRegistered) {
    return (
      <Layout>
        <Registration onRegister={handleRegister} />
      </Layout>
    );
  }

  if (state.isLoading) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center p-12 text-center">
          <div className="relative w-32 h-32 mb-8">
            <div className="absolute inset-0 border-4 border-blue-500/10 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-4 border-2 border-emerald-500/20 border-b-transparent rounded-full animate-spin-slow"></div>
          </div>
          <h2 className="text-2xl font-black text-white uppercase italic mb-2">Preparando Nodos</h2>
          <p className="text-blue-400 font-mono text-sm animate-pulse tracking-[0.2em]">
            GENERANDO 30 DESAFÍOS PARA {state.userName.toUpperCase()}...
          </p>
        </div>
      </Layout>
    );
  }

  if (state.isGameOver) {
    const accuracy = Math.round((state.history.filter(h => h.isCorrect).length / state.questions.length) * 100);
    let rank = "Novicio";
    if (accuracy > 90) rank = "Arquitecto de IA";
    else if (accuracy > 70) rank = "Ingeniero Senior";
    else if (accuracy > 40) rank = "Analista de Datos";

    return (
      <Layout>
        <div className="glass-panel rounded-3xl p-8 md:p-12 text-center animate-in zoom-in-95 duration-500">
          <div className="mb-6">
            <span className="px-4 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-mono uppercase tracking-widest">
              Informe Final de Simulación
            </span>
          </div>
          
          <h2 className="text-4xl font-black mb-2 text-white uppercase italic tracking-tighter">
            {state.userName}
          </h2>
          <p className="text-slate-400 font-mono text-sm mb-8 uppercase tracking-widest">Rango Alcanzado: <span className="text-blue-400 font-bold">{rank}</span></p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
              <div className="text-4xl font-mono text-emerald-400 font-bold">{state.score.toLocaleString()}</div>
              <div className="text-[10px] text-slate-500 uppercase mt-1 tracking-widest">Puntos Totales</div>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
              <div className="text-4xl font-mono text-blue-400 font-bold">{accuracy}%</div>
              <div className="text-[10px] text-slate-500 uppercase mt-1 tracking-widest">Precisión</div>
            </div>
          </div>
          
          <div className="mb-8 overflow-hidden rounded-xl border border-slate-800">
            <div className="max-h-48 overflow-y-auto bg-slate-900/80 p-4 space-y-2 text-left custom-scrollbar">
              {state.history.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 border-b border-slate-800/50 pb-2 last:border-0">
                  <span className={item.isCorrect ? "text-emerald-500" : "text-rose-500"}>
                    {item.isCorrect ? "●" : "○"}
                  </span>
                  <span className="text-[11px] text-slate-400 leading-tight font-mono">
                    <span className="text-slate-600 mr-2">#{idx + 1}</span> {item.question}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={downloadResults}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-xl transition-all shadow-xl uppercase tracking-widest text-sm flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              Descargar Resultados (.txt)
            </button>
            <button
              onClick={restartGame}
              className="w-full py-4 bg-slate-100 hover:bg-white text-slate-900 font-black rounded-xl transition-all shadow-xl uppercase tracking-widest text-sm"
            >
              Nueva Investigación
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  const currentQuestion = state.questions[state.currentQuestionIndex];

  return (
    <Layout>
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
             <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Investigador Activo</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">{state.userName}</h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-800/50 border border-slate-700 px-4 py-2 rounded-xl text-right">
            <span className="text-[10px] font-mono text-slate-500 block uppercase">Progreso</span>
            <span className="text-slate-200 font-mono font-bold text-lg">{state.currentQuestionIndex + 1}<span className="text-slate-600 mx-1">/</span>30</span>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-xl text-right min-w-[120px]">
            <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-tighter">Puntuación Neural</span>
            <span className="text-blue-400 font-mono font-bold text-xl">{state.score.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="w-full bg-slate-900 h-2 rounded-full mb-8 overflow-hidden border border-slate-800 p-[2px]">
        <div 
          className="bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_15px_rgba(59,130,246,0.5)]"
          style={{ width: `${((state.currentQuestionIndex + 1) / state.questions.length) * 100}%` }}
        ></div>
      </div>

      <div className="relative">
         <div className="absolute -top-3 left-4 px-3 py-0.5 bg-slate-800 border border-slate-700 rounded-full text-[9px] font-mono text-slate-400 uppercase tracking-widest z-10">
           Nivel: {currentQuestion?.difficulty}
         </div>
         {currentQuestion && (
           <QuestionCard
             question={currentQuestion}
             onAnswer={handleAnswer}
             disabled={false}
           />
         )}
      </div>
    </Layout>
  );
};

export default App;
