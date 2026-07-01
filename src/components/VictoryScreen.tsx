import React from 'react';
import { PlayerStats } from '../types';
import { Crown, Sparkles, Trophy, RotateCcw, ArrowUpRight, Flame, Heart } from 'lucide-react';

interface VictoryScreenProps {
  stats: PlayerStats;
  onRestart: () => void;
  onEndlessMode: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({ stats, onRestart, onEndlessMode }) => {
  const hpBonus = stats.hp * 500;
  const comboBonus = stats.maxCombo * 50;
  const finalScore = stats.score + hpBonus + comboBonus;

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 text-center select-none overflow-hidden min-h-0">
      <div className="max-w-xl w-full bg-zinc-900/90 backdrop-blur border border-amber-400/60 rounded-2xl p-6 shadow-2xl relative overflow-hidden flex flex-col justify-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-amber-500/15 blur-2xl pointer-events-none" />

        <div className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-amber-400 to-yellow-600 text-zinc-950 rounded-full mb-3 shadow-xl self-center animate-bounce">
          <Crown className="w-8 h-8 fill-current" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">
          CONGRATULATIONS!
        </h1>
        <p className="text-amber-400 font-bold text-xs mb-6 tracking-wider flex items-center justify-center gap-1">
          <Sparkles className="w-3.5 h-3.5 animate-spin shrink-0" />
          <span>全ステージボスを討伐し、世界に平和が訪れた！</span>
          <Sparkles className="w-3.5 h-3.5 animate-spin shrink-0" />
        </p>

        {/* Score Calculation Box */}
        <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 mb-6 space-y-2 text-xs font-mono">
          <div className="flex justify-between items-center text-zinc-400">
            <span>ベーススコア</span>
            <span className="font-bold text-white">{stats.score}</span>
          </div>

          <div className="flex justify-between items-center text-zinc-400">
            <span className="flex items-center gap-1 text-rose-400">
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>残りライフボーナス ({stats.hp}×500)</span>
            </span>
            <span className="font-bold text-rose-400">+{hpBonus}</span>
          </div>

          <div className="flex justify-between items-center text-zinc-400">
            <span className="flex items-center gap-1 text-orange-400">
              <Flame className="w-3.5 h-3.5" />
              <span>最大コンボボーナス ({stats.maxCombo}×50)</span>
            </span>
            <span className="font-bold text-orange-400">+{comboBonus}</span>
          </div>

          <div className="pt-2.5 border-t border-zinc-800 flex justify-between items-center font-black text-amber-300 font-sans text-sm">
            <span className="flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>最終スコア</span>
            </span>
            <span className="font-mono text-xl text-white drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">
              {finalScore}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={onEndlessMode}
            className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 hover:from-amber-400 hover:to-red-500 text-white font-black text-sm tracking-wider shadow-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-amber-400/40"
          >
            <ArrowUpRight className="w-4 h-4 shrink-0" />
            <span>エンドレスモード（さらなる強敵に挑む）</span>
          </button>

          <button
            onClick={onRestart}
            className="w-full py-2.5 px-6 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold text-xs tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 border border-zinc-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>タイトルに戻る</span>
          </button>
        </div>
      </div>
    </div>
  );
};
