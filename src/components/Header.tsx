import React from 'react';
import { PlayerStats } from '../types';
import { Heart, Shield, Trophy, Flame, Coins, Volume2, VolumeX, Pause } from 'lucide-react';

interface HeaderProps {
  stats: PlayerStats;
  soundEnabled: boolean;
  onToggleSound: () => void;
  showPauseButton?: boolean;
  onPause?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ stats, soundEnabled, onToggleSound, showPauseButton, onPause }) => {
  return (
    <header className="w-full bg-zinc-950/90 backdrop-blur border-b border-zinc-900 px-4 py-2 shrink-0 z-10 select-none">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 text-xs md:text-sm">
        {/* Title & Stage */}
        <div className="flex items-center gap-2.5">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-zinc-950 font-black px-2 py-0.5 rounded text-xs tracking-wider flex items-center gap-1 shadow-[0_0_10px_rgba(6,182,212,0.4)]">
            <Shield className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">TYPING QUEST</span>
            <span className="sm:hidden">TQ</span>
          </div>
          <div className="text-zinc-300 font-bold text-xs bg-zinc-900 px-2.5 py-0.5 rounded-full border border-zinc-800 flex items-center gap-1.5 font-mono">
            <span className="text-cyan-400">STAGE</span>
            <span className="text-white font-black">{stats.stage}</span>
            <span className="text-zinc-500 text-[10px]">/{stats.maxStage}</span>
          </div>
        </div>

        {/* Player Life Hearts */}
        <div className="flex items-center gap-1.5 shrink-0 px-3 py-1 bg-zinc-900/80 rounded-full border border-zinc-800">
          <span className="text-rose-500 font-bold text-xs mr-0.5 font-mono">LIFE</span>
          <div className="flex items-center gap-1">
            {Array.from({ length: stats.maxHp }).map((_, idx) => {
              const isAlive = idx < stats.hp;
              return (
                <Heart
                  key={idx}
                  className={`w-4 h-4 transition-all duration-300 ${
                    isAlive
                      ? 'text-rose-500 fill-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.8)] scale-100'
                      : 'text-zinc-800 fill-zinc-950 scale-90 opacity-40'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Stats & Controls */}
        <div className="flex items-center gap-2 md:gap-3 text-xs font-bold text-zinc-300 font-mono">
          <div className="flex items-center gap-1 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 text-amber-400">
            <Coins className="w-3 h-3 text-yellow-400" />
            <span>{stats.gold}G</span>
          </div>

          <div className="flex items-center gap-1 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 text-orange-400">
            <Flame className="w-3 h-3 text-orange-400" />
            <span>{stats.combo}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 text-cyan-400">
            <Trophy className="w-3 h-3 text-cyan-400" />
            <span>{stats.score}</span>
          </div>

          {showPauseButton && (
            <button
              onClick={onPause}
              className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 text-amber-400 hover:text-amber-300 transition cursor-pointer border border-zinc-800 ml-1 flex items-center justify-center"
              title="一時停止 (ESC)"
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
            </button>
          )}

          <button
            onClick={onToggleSound}
            className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition cursor-pointer border border-zinc-800"
            title={soundEnabled ? '効果音をミュート' : '効果音をオン'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5 text-rose-400" />}
          </button>
        </div>
      </div>
    </header>
  );
};
