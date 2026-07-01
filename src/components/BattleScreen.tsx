import React from 'react';
import { Monster, ActiveTurn } from '../types';
import { Clock, AlertTriangle, Sword, Sparkles } from 'lucide-react';

interface BattleScreenProps {
  monster: Monster;
  monsterHp: number;
  turn: ActiveTurn;
  isShaking: boolean;
  playerHitAnim: boolean;
  enemyHitAnim: boolean;
  floatingDamage: { text: string; color: string; id: number } | null;
}

export const BattleScreen: React.FC<BattleScreenProps> = ({
  monster,
  monsterHp,
  turn,
  isShaking,
  playerHitAnim,
  enemyHitAnim,
  floatingDamage,
}) => {
  const monsterHpPercent = Math.max(0, Math.min(100, (monsterHp / monster.maxHp) * 100));
  const timePercent = Math.max(0, Math.min(100, (turn.timeLeft / turn.maxTime) * 100));
  const timeColor = timePercent > 50 ? 'bg-emerald-400' : timePercent > 25 ? 'bg-amber-400' : 'bg-rose-500 animate-pulse';

  // Category badge styles
  const categoryColors: Record<string, string> = {
    こうげき: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    じゅもん: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    どうぐ: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    ぼうぎょ: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    めいぜりふ: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    モンスター: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
  };

  const badgeClass = categoryColors[turn.word.category] || 'bg-zinc-800 text-zinc-300 border-zinc-700';

  // Romaji characters formatting
  const romaji = turn.word.romaji;
  const typedPart = romaji.slice(0, turn.typedIndex);
  const activeChar = romaji[turn.typedIndex] || '';
  const untypedPart = romaji.slice(turn.typedIndex + 1);

  return (
    <div className={`flex-1 flex flex-col items-center justify-between p-2 max-w-4xl mx-auto w-full select-none relative overflow-hidden min-h-0 transition-transform ${isShaking ? 'animate-bounce translate-x-2' : ''}`}>
      {/* Floating damage popup */}
      {floatingDamage && (
        <div
          key={floatingDamage.id}
          className={`absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl sm:text-5xl font-black drop-shadow-2xl z-30 pointer-events-none animate-ping ${floatingDamage.color}`}
        >
          {floatingDamage.text}
        </div>
      )}

      {/* Monster Stage Area */}
      <div className="w-full flex flex-col items-center pt-1 pb-2 relative shrink-0">
        <div className="text-[11px] font-mono uppercase font-bold tracking-widest text-zinc-400 mb-0.5">
          {monster.title}
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-white mb-2 tracking-tight flex items-center gap-2">
          <span>{monster.name}</span>
        </h2>

        {/* Monster HP Bar */}
        <div className="w-full max-w-sm bg-zinc-950 h-5 rounded-full p-0.5 border border-zinc-800 mb-3 relative">
          <div
            className="h-full rounded-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 transition-all duration-300"
            style={{ width: `${monsterHpPercent}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold font-mono text-white tracking-wider drop-shadow">
            ENEMY HP {monsterHp}/{monster.maxHp}
          </div>
        </div>

        {/* Monster Avatar Box */}
        <div className="relative my-1">
          <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br ${monster.bgGradient} border border-zinc-700/80 shadow-2xl flex items-center justify-center relative overflow-hidden transition-all duration-150 ${playerHitAnim ? 'scale-110 brightness-200 saturate-200' : ''} ${enemyHitAnim ? 'rotate-12 opacity-80' : ''}`}>
            {/* Visual slash effect on hit */}
            {playerHitAnim && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                <Sword className="w-20 h-20 text-amber-300 animate-spin" />
              </div>
            )}
            <span className={`text-6xl sm:text-7xl transform transition-transform duration-500 ${turn.status === 'TYPING' ? 'animate-pulse' : ''}`}>
              {monster.imageEmoji}
            </span>
          </div>

          {/* Shadow underneath */}
          <div className="w-24 h-3 bg-black/60 blur-sm rounded-full mx-auto mt-1.5" />
        </div>
      </div>

      {/* Timer & Typing Prompt Box */}
      <div className="w-full max-w-2xl bg-zinc-900/90 backdrop-blur border border-zinc-800 rounded-2xl p-4 shadow-2xl relative overflow-hidden shrink min-h-0 flex flex-col justify-center">
        {/* Timer Bar Top */}
        <div className="mb-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-zinc-300 mb-1">
            <div className="flex items-center gap-1.5 text-amber-400 font-mono">
              <Clock className="w-3.5 h-3.5 animate-spin" />
              <span>TIME LIMIT</span>
            </div>
            <span className="font-mono text-xs font-black text-white">
              {turn.timeLeft.toFixed(1)}s
            </span>
          </div>
          <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-800">
            <div
              className={`h-full transition-all duration-100 ${timeColor}`}
              style={{ width: `${timePercent}%` }}
            />
          </div>
        </div>

        {/* Word Info Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-2 border-b border-zinc-800">
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider uppercase border ${badgeClass}`}>
            {turn.word.category}
          </span>

          {/* 3回までミスOK Indicators */}
          <div className="flex items-center gap-1 bg-zinc-950 px-2.5 py-1 rounded-lg border border-zinc-800/80 text-[11px] font-bold">
            <span className="text-zinc-400 mr-0.5">ミス枠：</span>
            {[0, 1, 2].map((idx) => {
              const isUsed = turn.currentMisses > idx;
              return (
                <div
                  key={idx}
                  className={`w-4 h-4 rounded text-[10px] flex items-center justify-center transition-all ${isUsed ? 'bg-rose-500/20 text-rose-500 border border-rose-500/40' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'}`}
                  title={isUsed ? 'ミス発生！' : 'ミスOK枠（セーフ）'}
                >
                  {isUsed ? '💥' : '🛡️'}
                </div>
              );
            })}
            <span className="ml-1 text-zinc-300 font-mono text-[10px]">
              あと<strong className={turn.currentMisses >= 3 ? 'text-rose-400 font-black' : 'text-emerald-400'}>{Math.max(0, 3 - turn.currentMisses)}</strong>回OK
            </span>
          </div>
        </div>

        {/* Japanese Target Display */}
        <div className="text-center my-1 space-y-0.5 px-2">
          <div className="text-base sm:text-lg md:text-xl font-black text-white tracking-normal drop-shadow break-words leading-snug">
            {turn.word.japanese}
          </div>
          {turn.word.japanese !== turn.word.kana && (
            <div className="text-zinc-400 text-xs sm:text-sm font-medium break-words">
              （{turn.word.kana}）
            </div>
          )}
        </div>

        {/* Romaji Typing Area */}
        <div className="bg-zinc-950 rounded-xl p-3 sm:p-4 border border-zinc-800/80 flex flex-wrap items-center justify-center font-mono text-sm sm:text-base md:text-xl tracking-wider my-2 min-h-[60px] break-all text-center leading-relaxed max-w-full">
          <span className="text-cyan-400 font-bold drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">
            {typedPart.toUpperCase()}
          </span>
          {activeChar && (
            <span className="bg-orange-400 text-zinc-950 font-black px-1.5 py-0.5 rounded mx-0.5 animate-pulse transform scale-110 shadow-lg inline-block my-0.5">
              {activeChar.toUpperCase()}
            </span>
          )}
          <span className="text-zinc-600 font-semibold">
            {untypedPart.toUpperCase()}
          </span>
        </div>

        {/* Helper Footer Wording */}
        <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1 font-medium">
          <span>キーボードでローマ字を入力してください</span>
          {turn.currentMisses >= 3 && (
            <span className="text-rose-400 font-bold flex items-center gap-1 animate-bounce">
              <AlertTriangle className="w-3 h-3" />
              <span>ミス枠ゼロ！次のミスで被弾します</span>
            </span>
          )}
        </div>
      </div>

      {/* Decorative Floor Hint */}
      <div className="mt-1.5 text-[11px] text-zinc-600 flex items-center gap-1.5 shrink-0 font-mono">
        <Sparkles className="w-3 h-3 text-cyan-500" />
        <span>素早く正確に叩いて敵の攻撃を封じ込め</span>
      </div>
    </div>
  );
};
