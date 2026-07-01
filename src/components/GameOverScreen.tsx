import React from 'react';
import { PlayerStats } from '../types';
import { Skull, RotateCcw, Trophy, Flame, Keyboard, ShieldAlert } from 'lucide-react';

interface GameOverScreenProps {
  stats: PlayerStats;
  onRetryStage: () => void;
  onRestartGame: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ stats, onRetryStage, onRestartGame }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 text-center select-none overflow-hidden min-h-0">
      <div className="max-w-xl w-full bg-zinc-900/90 backdrop-blur border border-rose-600/40 rounded-2xl p-6 shadow-2xl relative overflow-hidden flex flex-col justify-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-24 bg-rose-500/10 blur-2xl pointer-events-none" />

        <div className="inline-flex items-center justify-center p-3 bg-rose-500/20 text-rose-500 rounded-full mb-3 border border-rose-500/30 self-center animate-pulse">
          <Skull className="w-10 h-10" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-rose-500 tracking-tight mb-1">
          GAME OVER
        </h1>
        <p className="text-zinc-300 font-bold text-xs mb-6 font-mono">
          力尽きてしまった…（到達階層：STAGE {stats.stage}）
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6 text-xs">
          <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
            <div className="text-zinc-500 text-[10px] font-bold flex items-center justify-center gap-1 mb-1">
              <ShieldAlert className="w-3 h-3 text-amber-500" />
              <span>到達ステージ</span>
            </div>
            <div className="text-base font-black text-white font-mono">{stats.stage}</div>
          </div>

          <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
            <div className="text-zinc-500 text-[10px] font-bold flex items-center justify-center gap-1 mb-1">
              <Trophy className="w-3 h-3 text-cyan-400" />
              <span>スコア</span>
            </div>
            <div className="text-base font-black text-cyan-400 font-mono">{stats.score}</div>
          </div>

          <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
            <div className="text-zinc-500 text-[10px] font-bold flex items-center justify-center gap-1 mb-1">
              <Flame className="w-3 h-3 text-orange-400" />
              <span>最大コンボ</span>
            </div>
            <div className="text-base font-black text-orange-400 font-mono">{stats.maxCombo}</div>
          </div>

          <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-800">
            <div className="text-zinc-500 text-[10px] font-bold flex items-center justify-center gap-1 mb-1">
              <Keyboard className="w-3 h-3 text-emerald-400" />
              <span>入力文字数</span>
            </div>
            <div className="text-base font-black text-emerald-400 font-mono">{stats.correctKeys}</div>
          </div>
        </div>

        {/* Retry Buttons */}
        <div className="space-y-2">
          <button
            onClick={onRetryStage}
            className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-black text-base tracking-widest uppercase shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 border border-rose-400/30"
          >
            <RotateCcw className="w-4 h-4" />
            <span>STAGE {stats.stage} を最初からやり直す</span>
          </button>

          <button
            onClick={onRestartGame}
            className="w-full py-2 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 font-bold text-xs tracking-wider transition-all cursor-pointer"
          >
            最初（STAGE 1）からリセットする
          </button>
        </div>
      </div>
    </div>
  );
};
