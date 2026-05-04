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
      const isJackpot = Math.random() > 0.8;
      const newCombo = combo + 1;
      const bonus = Math.floor(newCombo / 3) * 50;
      const jackpotBonus = isJackpot ? 500 : 0;
      
      setScore(s => s + 100 + bonus + jackpotBonus);
      setCombo(newCombo);
      setReaction('happy');
      setShowConfetti(true);
      
      if (isJackpot) {
        playSound('powerup');
        speak("JACKPOT! Nishu ki lottery lag gayi! Ghop Ghop!");
      } else {
        playSound('boing');
        if (newCombo % 3 === 0) {
          playSound('powerup');
        }
        speak("", "correct");
      }
      
      setTimeout(handleNext, 2000);
    } else {
      triggerWrong();
    }
  };

  useEffect(() => {
    // Timer removed as requested
  }, []);

  if (status === 'idle') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[85vh] glass-premium p-16 rounded-[70px] border-2 border-yellow-500/20 shadow-[0_0_100px_rgba(234,179,8,0.1)] max-w-5xl mx-auto relative overflow-hidden group">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-fuchsia-500/10 rounded-full blur-[120px] animate-pulse delay-1000" />

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-20 z-10"
        >
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-yellow-500" />
            <span className="text-yellow-500 font-black tracking-[0.5em] text-xs uppercase animate-pulse">Ultra Luxury Edition</span>
            <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-yellow-500" />
          </div>
          <h1 className="text-8xl md:text-[140px] font-black uppercase italic tracking-tighter text-white leading-[0.8] mb-10 drop-shadow-[0_10px_20px_rgba(0,0,0,1)]">
            PAY PAY <br /> <span className="bg-gradient-to-b from-yellow-200 via-yellow-500 to-amber-600 bg-clip-text text-transparent neon-text-gold">LEGEND</span>
          </h1>
          <p className="text-gray-400 font-medium tracking-widest text-sm uppercase">Featuring Nishu & Pay Pay</p>
        </motion.div>

        <div className="flex gap-12 md:gap-24 mb-24 items-end z-10 scale-110">
          <Character name="Nishu" reaction="idle" />
          <Character name="Pay Pay" reaction="idle" />
        </div>

        <div className="space-y-8 w-full flex flex-col items-center z-10">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(234,179,8,0.5)" }}
            whileTap={{ scale: 0.95 }}
            onClick={startGame}
            className="w-full max-w-md bg-gradient-to-br from-yellow-300 via-yellow-500 to-amber-600 text-black text-4xl font-black py-10 rounded-[45px] shadow-2xl uppercase tracking-tighter border-t-2 border-white/50 relative overflow-hidden group/btn"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10">START REVOLUTION</span>
          </motion.button>
          <div className="bg-white/5 backdrop-blur-2xl px-12 py-4 rounded-3xl border border-white/10 shadow-inner">
            <p className="text-xl font-black uppercase tracking-[0.3em] text-yellow-500/90">Hall of Fame: {highScore}</p>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'ended') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[85vh] glass-premium p-16 rounded-[70px] border-2 border-yellow-500/20 shadow-2xl text-white max-w-3xl mx-auto relative overflow-hidden backdrop-blur-3xl">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-fuchsia-600/10" />
        
        <motion.div
           animate={{ 
             y: [0, -25, 0],
             scale: [1, 1.1, 1],
             filter: ["drop-shadow(0 0 20px rgba(234,179,8,0.3))", "drop-shadow(0 0 50px rgba(234,179,8,0.7))", "drop-shadow(0 0 20px rgba(234,179,8,0.3))"]
           }}
           transition={{ repeat: Infinity, duration: 3 }}
           className="relative z-10"
        >
          <Trophy size={160} className="mb-10 text-yellow-400" />
        </motion.div>
        
        <h1 className="text-8xl font-black mb-12 uppercase italic tracking-tighter text-center leading-[0.8] z-10">
          <span className="text-gray-400 text-2xl not-italic block mb-4 tracking-[0.4em]">Tournament Results</span>
          LEGENDARY <br /> <span className="neon-text-gold bg-gradient-to-r from-yellow-200 via-yellow-500 to-amber-500 bg-clip-text text-transparent">WINNER</span>
        </h1>
        
        <div className="bg-black/40 backdrop-blur-3xl p-16 rounded-[60px] border border-white/10 mb-16 w-full text-center relative z-10">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-500 text-black px-6 py-1 rounded-full text-xs font-black tracking-widest uppercase">
            S-Tier Rank
          </div>
          <div className="relative">
            <p className="text-xl font-bold uppercase tracking-[0.4em] text-white/40 mb-4">Final Net Worth</p>
            <p className="text-[120px] font-black text-white mb-8 tracking-tighter leading-none drop-shadow-2xl">{score}</p>
            <div className="flex justify-center gap-8">
               <div className="glass-premium px-8 py-4 rounded-3xl border border-white/10">
                 <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Stage</span>
                 <span className="text-2xl font-black text-white italic">{currentIdx + 1}</span>
               </div>
               <div className="glass-premium px-8 py-4 rounded-3xl border border-yellow-500/20 text-yellow-500">
                 <span className="block text-[10px] uppercase tracking-widest text-yellow-500/40 mb-1">Streaks</span>
                 <span className="text-2xl font-black italic">{combo}X</span>
               </div>
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(255,255,255,0.3)" }}
          whileTap={{ scale: 0.95 }}
          onClick={startGame}
          className="bg-white text-black text-4xl font-black px-16 py-8 rounded-[40px] shadow-[0_20px_40px_rgba(255,255,255,0.1)] flex items-center gap-6 uppercase tracking-tighter z-10"
        >
          <RefreshCcw size={42} /> RE-ENTER ARENA
        </motion.button>
      </div>
    );
  }

  const currentQuestion = QUESTIONS[currentIdx];

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-8">
      {/* HUD */}
      <div className="grid grid-cols-2 lg:grid-cols-3 items-center gap-8 mb-12">
        <div className="flex flex-col gap-4">
            <div className="glass-premium px-8 py-5 rounded-3xl border border-white/10 flex items-center gap-5 shadow-2xl">
              <div className="bg-yellow-500 p-3 rounded-2xl shadow-[0_0_20px_rgba(234,179,8,0.5)]">
                <Star className="text-black fill-black w-8 h-8" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Fortune</span>
                <span className="text-4xl font-black italic text-white leading-none">{score}</span>
              </div>
            </div>
            {combo > 1 && (
               <motion.div 
                 initial={{ x: -100, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 className="bg-gradient-to-r from-pink-600 to-fuchsia-700 text-white px-6 py-2 rounded-2xl border border-white/20 font-black text-lg w-fit flex items-center gap-2 shadow-2xl"
               >
                 <Flame size={20} className="fill-white" /> {combo}X MULTIPLIER
               </motion.div>
            )}
        </div>

        <div className="hidden lg:flex justify-center">
          <div className="bg-white/5 backdrop-blur-md px-10 py-3 rounded-full border border-white/10 font-black italic tracking-widest text-sm text-yellow-500/80 uppercase">
             Mastering Questions... 💎
          </div>
        </div>

        <div className="flex flex-col items-end gap-3">
          <div className="glass-premium px-8 py-5 rounded-3xl border border-white/10 flex flex-col items-center min-w-[140px] shadow-2xl">
              <span className="text-[10px] font-black uppercase tracking-widest opacity-40 mb-1">Milestone</span>
              <span className="text-4xl font-black text-white italic">{currentIdx + 1}<span className="text-xl opacity-30 mx-1">/</span>{QUESTIONS.length}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-4 bg-white/5 rounded-full border border-white/10 mb-16 overflow-hidden p-[2px] shadow-inner">
          <motion.div 
             className="h-full bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-500 rounded-full shadow-[0_0_20px_rgba(234,179,8,0.5)]"
             initial={{ width: 0 }}
             animate={{ width: `${((currentIdx) / QUESTIONS.length) * 100}%` }}
          />
      </div>

      {/* Main Area */}
      <div className="flex flex-col lg:flex-row gap-16 items-center justify-center">
        <div className="relative order-2 lg:order-1 scale-110">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIdx}
              initial={{ x: -150, opacity: 0, rotate: -10 }}
              animate={{ x: 0, opacity: 1, rotate: 0 }}
              exit={{ x: 150, opacity: 0, rotate: 10 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="flex items-end -space-x-12"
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
               {[...Array(30)].map((_, i) => (
                 <motion.div
                   key={i}
                   initial={{ y: 0, x: 0, scale: 0 }}
                   animate={{ 
                     y: [0, -300, -200], 
                     x: [0, (i - 15) * 30], 
                     scale: [0, 2, 0],
                     rotate: [0, 720] 
                   }}
                   transition={{ duration: 1.2, ease: "easeOut" }}
                   className={`absolute left-1/2 top-1/2 w-5 h-5 rounded-sm ${['bg-yellow-400', 'bg-white', 'bg-blue-400', 'bg-fuchsia-500'][i % 4]} shadow-xl`}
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
      <div className="mt-20 text-center">
        <div className="inline-flex items-center gap-4 bg-white/5 backdrop-blur-md px-10 py-3 rounded-full border border-white/10 shadow-2xl">
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
          <p className="text-white/40 font-bold tracking-[0.3em] text-[10px] uppercase">
            Developed by <span className="text-white">@NVR_ROHIT_BHAI</span>
          </p>
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
};
