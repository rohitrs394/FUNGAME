import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface CharacterProps {
  name: 'Nishu' | 'Pay Pay';
  reaction?: 'happy' | 'sad' | 'punished' | 'idle';
  punishmentType?: 'slime' | 'garbage' | 'water' | 'banana' | null;
}

export const Character: React.FC<CharacterProps> = ({ name, reaction = 'idle', punishmentType }) => {
  const isNishu = name === 'Nishu';
  const seed = isNishu ? 'Nishu' : 'PayPay';
  const imgUrl = `https://api.dicebear.com/7.x/big-ears/svg?seed=${seed}&backgroundColor=transparent`;

  return (
    <div className="relative flex flex-col items-center justify-center p-4">
      <motion.div
        animate={
          reaction === 'happy'
            ? { y: [0, -30, 0], scale: [1, 1.25, 1], rotate: [0, 10, -10, 0] }
            : reaction === 'sad'
            ? { x: [-5, 5, -5, 5, 0], scale: 0.9 }
            : reaction === 'punished'
            ? { scale: [1, 0.7, 1.2, 1], rotate: [0, 20, -20, 0], y: [0, 30, -15, 0] }
            : { y: [0, -12, 0], rotate: [0, 2, -2, 0] }
        }
        transition={
          reaction === 'happy'
            ? { repeat: Infinity, duration: 0.4 }
            : reaction === 'idle'
            ? { repeat: Infinity, duration: 2.5, ease: "easeInOut" }
            : { duration: 0.6 }
        }
        className="w-48 h-48 md:w-64 md:h-64 relative"
      >
        <div className={`absolute inset-0 rounded-full blur-[80px] opacity-30 animate-pulse ${isNishu ? 'bg-yellow-400' : 'bg-fuchsia-600'}`} />
        <img
          src={imgUrl}
          alt={name}
          className="w-full h-full object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.6)] relative z-10"
          referrerPolicy="no-referrer"
        />
        
        {/* Reaction overlays */}
        <AnimatePresence>
          {reaction === 'happy' && (
            <motion.div
              initial={{ scale: 0, opacity: 0, y: 0 }}
              animate={{ scale: 1.8, opacity: 1, y: -60 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute -top-4 -right-4 text-7xl drop-shadow-[0_0_30px_rgba(234,179,8,1)]"
            >
               💎
            </motion.div>
          )}
          {reaction === 'sad' && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute -top-4 -left-4 text-5xl"
            >
              😭
            </motion.div>
          )}
        </AnimatePresence>

        {/* Punishment Effects */}
        {reaction === 'punished' && punishmentType && (
          <motion.div
            initial={{ y: -300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute inset-0 pointer-events-none flex items-center justify-center z-50"
          >
            {punishmentType === 'slime' && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: [1, 3, 3.5] }}
                className="absolute inset-0 bg-green-500/80 rounded-full blur-3xl opacity-90" 
              />
            )}
            {punishmentType === 'garbage' && (
              <div className="relative">
                <motion.div 
                  initial={{ y: -400, rotate: 0, scale: 0 }}
                  animate={{ y: -40, rotate: 1080, scale: 2.5 }}
                  className="text-9xl drop-shadow-[0_20px_20px_rgba(0,0,0,0.6)]"
                >
                  💩
                </motion.div>
                <div className="absolute -inset-20 bg-amber-900/50 rounded-full blur-[60px]" />
              </div>
            )}
            {punishmentType === 'water' && (
              <motion.div 
                animate={{ scale: [0, 5], opacity: [1, 0] }}
                className="absolute inset-0 bg-blue-500 rounded-full border-[10px] border-white" 
              />
            )}
            {punishmentType === 'pee' && (
              <div className="absolute inset-0 flex flex-col items-center">
                 <motion.div
                   initial={{ height: 0, opacity: 0 }}
                   animate={{ height: 300, opacity: 1 }}
                   transition={{ duration: 1 }}
                   className="w-4 bg-yellow-400 rounded-b-full shadow-[0_0_20px_rgba(250,204,21,0.8)]"
                 />
                 <motion.div
                   initial={{ scale: 0 }}
                   animate={{ scale: 1.5 }}
                   className="text-6xl -mt-4"
                 >
                   💦
                 </motion.div>
              </div>
            )}
            {punishmentType === 'banana' && (
              <motion.div
                animate={{ rotate: [0, 720], x: [0, 200, -200, 0], scale: [1, 2, 1] }}
                className="text-8xl"
              >
                🍌
              </motion.div>
            )}
          </motion.div>
        )}
      </motion.div>
      <div className="mt-6 px-10 py-2 bg-gradient-to-r from-black to-gray-800 rounded-full shadow-[6px_6px_0px_0px_rgba(255,20,147,1)] border-2 border-white">
        <span className="font-black text-2xl uppercase italic tracking-tighter text-white">
          {name}
        </span>
      </div>
    </div>
  );
};
