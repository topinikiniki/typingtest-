import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Monster } from '../types';
import { Swords } from 'lucide-react';

interface CountdownScreenProps {
  monster: Monster;
  stageNum: number;
  onComplete: () => void;
}

export const CountdownScreen: React.FC<CountdownScreenProps> = ({ monster, stageNum, onComplete }) => {
  const [count, setCount] = useState<number | string>(3);

  useEffect(() => {
    const timer1 = setTimeout(() => setCount(2), 700);
    const timer2 = setTimeout(() => setCount(1), 1400);
    const timer3 = setTimeout(() => setCount('BATTLE START!'), 2100);
    const timer4 = setTimeout(() => onComplete(), 2800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center relative select-none p-4 overflow-hidden">
      <div className="flex flex-col items-center justify-center z-50 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-cyan-400 font-mono tracking-widest text-base md:text-lg font-bold uppercase mb-2 flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/20"
        >
          <Swords className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>STAGE {stageNum}</span>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl md:text-3xl font-black text-zinc-100 mb-8 tracking-tight"
        >
          {monster.title} <span className="text-cyan-400">{monster.name}</span> があらわれた！
        </motion.h2>

        <div className="h-32 flex items-center justify-center my-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={count}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.5 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={`font-black tracking-tighter ${
                typeof count === 'string' 
                  ? 'text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-500 drop-shadow-[0_0_25px_rgba(249,115,22,0.6)]' 
                  : 'text-7xl md:text-8xl text-cyan-400 drop-shadow-[0_0_30px_rgba(6,182,212,0.8)] font-mono'
              }`}
            >
              {count}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="text-zinc-500 font-mono text-xs md:text-sm mt-8 tracking-wider animate-pulse">
          GET YOUR KEYBOARD READY...
        </p>
      </div>
    </div>
  );
};
