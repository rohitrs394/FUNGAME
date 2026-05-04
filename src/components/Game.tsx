import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Trophy, RefreshCcw, Zap, Flame } from 'lucide-react';
import { QUESTIONS } from '../data';
import { GameStatus, PunishmentType } from '../types';
import { QuestionCard } from './QuestionCard';
import { Character } from './Character';
import { playSound, speak } from '../utils/audio';

export const Game: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>('idle');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [reaction, setReaction] = useState<'happy' | 'sad' | 'punished' | 'idle'>('idle');
  const [punishment, setPunishment] = useState<PunishmentType | null>(null);
  const [highScore, setHighScore] = useState(Number(localStorage.getItem('highScore') || '0'));
  const [showConfetti, setShowConfetti] = useState(false);

  const punishments: PunishmentType[] = ['slime', 'garbage', 'water', 'banana', 'pee'];

  const startGame = () => {
    setStatus('playing');
    setCurrentIdx(0);
    setScore(0);
    setCombo(0);
    setSelectedOption(null);
    setReaction('idle');
    playSound('powerup');
    speak("Asal khel ab shuru hua Nishu!");
  };

  const handleNext = useCallback(() => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(curr => curr + 1);
      setSelectedOption(null);
      setReaction('idle');
      setPunishment(null);
      setShowConfetti(false);
    } else {
      setStatus('ended');
      setSelectedOption(null);
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem('highScore', score.toString());
      }
      speak("Gazab record tod diya tune Nishu!");
    }
  }, [currentIdx, score, highScore]);

  const triggerWrong = useCallback(() => {
    if (selectedOption !== null && selectedOption !== -1) return;
    
    setSelectedOption(-1);
    setCombo(0);
    setReaction('punished');
    const p = punishments[Math.floor(Math.random() * punishments.length)];
    setPunishment(p);
    playSound('wrong');
    playSound(p === 'banana' ? 'slip' : p === 'pee' ? 'splash' : p === 'water' ? 'splash' : 'boing');
    speak("", "wrong");
    
    const mainEl = document.querySelector('main');
    if (mainEl) {
      mainEl.classList.add('animate-shake');
      setTimeout(() => mainEl.classList.remove('animate-shake'), 500);
    }

    setTimeout(handleNext, 3000);
  }, [handleNext, selectedOption]);

  const handleAnswer = (index: number) => {
    if (status !== 'playing' || selectedOption !== null) return;
    
    setSelectedOption(index);
    const isCorrect = index === QUESTIONS[currentIdx].correctAnswer;

    if (isCorrect) {
      const newCombo = combo + 1;
      const bonus = Math.floor(newCombo / 3) * 50;
      setScore(s => s + 100 + bonus);
      setCombo(newCombo);
      setReaction('happy');
      setShowConfetti(true);
      playSound('boing');
      if (newCombo % 3 === 0) {
        playSound('powerup');
      }
      speak("", "correct");
      
      setTimeout(handleNext, 1800);
    } else {
      triggerWrong();
    }
  };

  useEffect(() => {
    // Timer removed as requested
  }, []);

  if (status === 'idle') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-yellow-400 p-8 rounded-[50px] border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] max-w-2xl mx-auto">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-center mb-10"
        >
          <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter text-black leading-none mb-2">
            PAY PAY <br /> <span className="text-pink-600">QUIZ</span>
          </h1>
          <div className="bg-black text-white py-1 px-4 inline-block transform -rotate-3 font-bold text-xl">
             ULTIMATE CHALLENGE 😂
          </div>
        </motion.div>

        <div className="flex gap-4 md:gap-12 mb-12 items-end">
          <Character name="Nishu" reaction="idle" />
          <Character name="Pay Pay" reaction="idle" />
        </div>

        <div className="space-y-4 w-full flex flex-col items-center">
          <motion.button
            whileHover={{ scale: 1.05, rotate: -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={startGame}
            className="w-full bg-pink-600 text-white text-4xl font-black py-8 rounded-[30px] border-6 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] uppercase"
          >
            PLAY NOW!
          </motion.button>
          <p className="text-xl font-black uppercase opacity-60">High Score: {highScore}</p>
        </div>
      </div>
    );
  }

  if (status === 'ended') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-blue-600 p-8 rounded-[50px] border-8 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] text-white max-w-2xl mx-auto">
        <motion.div
           animate={{ rotate: [0, 10, -10, 0] }}
           transition={{ repeat: Infinity, duration: 1 }}
        >
          <Trophy size={120} className="mb-6 text-yellow-400 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]" />
        </motion.div>
        
        <h1 className="text-7xl font-black mb-8 uppercase italic tracking-tighter text-center">
          BOOM! <br /> FINISHED
        </h1>
        
        <div className="bg-white text-black p-10 rounded-[40px] border-6 border-black mb-10 w-full text-center relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-2xl font-black uppercase opacity-40 mb-2">Grand Score</p>
            <p className="text-8xl font-black text-pink-600 mb-4">{score}</p>
            <div className="flex justify-center gap-4">
               <div className="bg-gray-100 px-4 py-2 rounded-xl font-bold border-2 border-black">
                 LVL {currentIdx + 1}
               </div>
               <div className="bg-yellow-400 px-4 py-2 rounded-xl font-bold border-2 border-black">
                 MAX COMBO {combo}
               </div>
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.1, rotate: 2 }}
          whileTap={{ scale: 0.9 }}
          onClick={startGame}
          className="bg-yellow-400 text-black text-3xl font-black px-12 py-6 rounded-[30px] border-6 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center gap-4"
        >
          <RefreshCcw size={32} /> RESTART
        </motion.button>
      </div>
    );
  }

  const currentQuestion = QUESTIONS[currentIdx];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-4 md:py-8">
      {/* HUD */}
      <div className="grid grid-cols-2 lg:grid-cols-3 items-center gap-4 mb-8">
        <div className="flex flex-col gap-2">
            <div className="bg-white p-3 rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-3">
              <Star className="text-yellow-500 fill-yellow-500 w-6 h-6" />
              <span className="text-3xl font-black italic">{score}</span>
            </div>
            {combo > 1 && (
               <motion.div 
                 initial={{ x: -50, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 className="bg-pink-600 text-white px-4 py-1 rounded-xl border-2 border-black font-black text-sm w-fit flex items-center gap-1 shadow-md"
               >
                 <Flame size={14} className="fill-white" /> {combo}X COMBO
               </motion.div>
            )}
        </div>

        <div className="hidden lg:flex justify-center">
          <div className="bg-black text-white px-6 py-2 rounded-full font-black italic transform -rotate-2">
            NO TIMER - TAKE YOUR TIME! 😂
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="bg-white px-6 py-3 rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center">
              <span className="text-[10px] font-black uppercase opacity-40">Level</span>
              <span className="text-2xl font-black">{currentIdx + 1}/{QUESTIONS.length}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-6 bg-black/10 rounded-full border-4 border-black mb-12 overflow-hidden p-1">
          <motion.div 
             className="h-full bg-yellow-400 rounded-full border-2 border-black"
             initial={{ width: 0 }}
             animate={{ width: `${((currentIdx) / QUESTIONS.length) * 100}%` }}
          />
      </div>

      {/* Main Area */}
      <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
        <div className="relative order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              className="flex items-end -space-x-8"
            >
              <Character 
                name="Nishu" 
                reaction={reaction === 'happy' ? 'happy' : 'idle'} 
              />
              <Character 
                name="Pay Pay" 
                reaction={reaction === 'punished' ? 'punished' : 'idle'} 
                punishmentType={punishment}
              />
            </motion.div>
          </AnimatePresence>

          {/* Confetti Animation */}
          {showConfetti && (
            <div className="absolute inset-0 z-50 pointer-events-none">
               {[...Array(20)].map((_, i) => (
                 <motion.div
                   key={i}
                   initial={{ y: 0, x: 0, scale: 0 }}
                   animate={{ 
                     y: [0, -200, -100], 
                     x: [0, (i - 10) * 20], 
                     scale: [0, 1.5, 0],
                     rotate: [0, 360] 
                   }}
                   transition={{ duration: 1 }}
                   className={`absolute left-1/2 top-1/2 w-4 h-4 rounded-sm ${['bg-red-500', 'bg-yellow-400', 'bg-blue-400', 'bg-green-400'][i % 4]}`}
                 />
               ))}
            </div>
          )}
        </div>

        <div className="w-full flex justify-center order-1 lg:order-2">
          {currentQuestion && (
            <QuestionCard
              question={currentQuestion}
              selectedOption={selectedOption}
              onSelect={handleAnswer}
              disabled={selectedOption !== null}
            />
          )}
        </div>
      </div>
      
      {/* Bottom Label */}
      <div className="mt-16 text-center">
        <div className="inline-block bg-white px-6 py-2 rounded-full border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
           <p className="text-black font-black tracking-[0.2em] text-xs">
             DEVELOPED BY @NVR_ROHIT_BHAI
           </p>
        </div>
      </div>
    </div>
  );
};
