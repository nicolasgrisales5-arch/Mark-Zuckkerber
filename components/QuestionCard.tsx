
import React, { useState, useEffect } from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  onAnswer: (selectedIndex: number) => void;
  disabled: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer, disabled }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setSelected(null);
    setRevealed(false);
  }, [question]);

  const handleSelect = (idx: number) => {
    if (disabled || revealed) return;
    setSelected(idx);
    setRevealed(true);
    setTimeout(() => onAnswer(idx), 1500);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8 shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
      <div className="mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-slate-100 leading-tight">
          {question.text}
        </h2>
      </div>

      <div className="space-y-3">
        {question.options.map((option, idx) => {
          const isCorrect = idx === question.correctAnswer;
          const isSelected = idx === selected;
          
          let buttonClasses = "w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center group ";
          
          if (!revealed) {
            buttonClasses += "border-slate-700 hover:border-blue-500 hover:bg-blue-500/10 text-slate-300";
          } else {
            if (isCorrect) {
              buttonClasses += "border-emerald-500 bg-emerald-500/20 text-emerald-400 scale-[1.02]";
            } else if (isSelected && !isCorrect) {
              buttonClasses += "border-rose-500 bg-rose-500/20 text-rose-400";
            } else {
              buttonClasses += "border-slate-800 text-slate-600 opacity-50";
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={disabled || revealed}
              className={buttonClasses}
            >
              <span className={`w-8 h-8 rounded-full border flex items-center justify-center mr-4 text-xs font-bold transition-colors ${
                revealed && isCorrect ? 'bg-emerald-500 border-emerald-500 text-slate-900' : 
                revealed && isSelected && !isCorrect ? 'bg-rose-500 border-rose-500 text-slate-900' :
                'border-slate-700 group-hover:border-blue-500'
              }`}>
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="font-medium">{option}</span>
            </button>
          );
        })}
      </div>

      {revealed && (
        <div className="mt-6 p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-slate-400 text-sm animate-in zoom-in-95 duration-300">
          <p className="font-bold text-slate-300 mb-1 uppercase text-xs tracking-tighter">Explicación</p>
          {question.explanation}
        </div>
      )}
    </div>
  );
};
