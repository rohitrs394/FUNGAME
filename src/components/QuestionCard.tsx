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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-xl bg-white rounded-3xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-black"
    >
      <h2 className="text-2xl md:text-3xl font-black text-center mb-8 leading-tight">
        {question.text}
      </h2>
      <div className="grid grid-cols-1 gap-4">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === index;
          return (
            <motion.button
              key={index}
              whileHover={!disabled ? { scale: 1.02 } : {}}
              whileTap={!disabled ? { scale: 0.98 } : {}}
              onClick={() => onSelect(index)}
              disabled={disabled}
              className={`
                p-4 text-lg font-bold text-left rounded-2xl border-4 border-black transition-colors
                ${isSelected 
                  ? 'bg-yellow-400 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' 
                  : 'bg-white hover:bg-pink-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}
                disabled:opacity-80
              `}
            >
              <div className="flex items-center">
                <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center mr-4 text-sm">
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};
