import React from 'react';
import { motion } from 'motion/react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  selectedOption: number | null;
  onSelect: (index: number) => void;
  disabled: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  onSelect,
  disabled
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-xl glass-premium rounded-[50px] p-10 shadow-[0_40px_100px_rgba(0,0,0,0.6),0_0_30px_rgba(234,179,8,0.1)] border-t border-white/20 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-80" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-yellow-500/5 blur-[60px] rounded-full" />
      
      <h2 className="text-3xl md:text-5xl font-black text-center mb-12 text-white italic tracking-tighter leading-tight drop-shadow-lg">
        {question.text}
      </h2>
      <div className="grid grid-cols-1 gap-6">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === index;
          return (
            <motion.button
              key={index}
              whileHover={!disabled ? { scale: 1.02, x: 10, backgroundColor: "rgba(255,255,255,0.08)" } : {}}
              whileTap={!disabled ? { scale: 0.98 } : {}}
              onClick={() => onSelect(index)}
              disabled={disabled}
              className={`
                p-6 text-2xl font-black text-left rounded-[30px] border transition-all duration-500 relative overflow-hidden group
                ${isSelected 
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-600 text-black border-yellow-300 shadow-[0_0_40px_rgba(234,179,8,0.4)]' 
                  : 'bg-white/5 text-gray-300 border-white/10 hover:border-yellow-500/50'}
                disabled:opacity-80
              `}
            >
              <div className="flex items-center relative z-10">
                <span className={`
                  w-12 h-12 rounded-2xl flex items-center justify-center mr-6 text-xl font-black italic
                  ${isSelected ? 'bg-black text-yellow-400' : 'bg-white/10 text-white group-hover:bg-yellow-500/20'}
                `}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="tracking-tighter uppercase">{option}</span>
              </div>
              {!isSelected && !disabled && (
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/5 to-yellow-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};
