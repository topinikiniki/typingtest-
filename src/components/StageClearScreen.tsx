import React from 'react';
import { Monster, PlayerStats } from '../types';
import { Trophy, Coins, ArrowRight, Heart, Sword, ShieldAlert, Sparkles, Zap } from 'lucide-react';

interface StageClearScreenProps {
  monster: Monster;
  stats: PlayerStats;
  didLevelUp: boolean;
  onChooseRewardAndNext: (rewardType: 'heal' | 'attack' | 'maxhp') => void;
}

export const StageClearScreen: React.FC<StageClearScreenProps> = ({
  monster,
  stats,
  didLevelUp,
  onChooseRewardAndNext,
}) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 text-center select-none overflow-hidden min-h-0">
      <div className="max-w-xl w-full bg-zinc-900/90 backdrop-blur border border-emerald-500/40 rounded-2xl p-6 shadow-2xl relative overflow-hidden flex flex-col justify-center">
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-24 bg-emerald-500/10 blur-2xl pointer-events-none" />

        <div className="inline-flex items-center justify-center p-2.5 bg-emerald-500/20 text-emerald-400 rounded-full mb-2 border border-emerald-500/30 self-center animate-bounce">
          <Trophy className="w-6 h-6" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-0.5">
          STAGE {stats.stage} CLEAR!
        </h2>
        <p className="text-emerald-400 font-bold text-xs mb-4">
          {monster.name} を討伐した！
        </p>

        {/* Rewards Summary Box */}
        <div className="bg-zinc-950 rounded-xl p-3 border border-zinc-800 flex justify-center gap-6 mb-4 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-amber-400 font-bold">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>+{monster.exp} EXP</span>
          </div>
          <div className="flex items-center gap-1.5 text-yellow-400 font-bold">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span>+{monster.gold} Gold</span>
          </div>
        </div>

        {/* Level up banner */}
        {didLevelUp && (
          <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10 border border-amber-400/80 rounded-xl p-3 mb-4 animate-pulse text-xs">
            <div className="text-amber-300 font-black text-sm flex items-center justify-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-300 fill-current" />
              <span>LEVEL UP! Lv.{stats.level} になった！</span>
            </div>
            <p className="text-zinc-300 text-[11px] mt-0.5">
              攻撃力が上昇しライフが全回復した！
            </p>
          </div>
        )}

        {/* Reward Selection */}
        <div className="text-left">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 mb-2 text-center font-mono">
            ✦ 次のステージへの報酬を1つ選択 ✦
          </h3>

          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => onChooseRewardAndNext('heal')}
              className="p-3 rounded-xl bg-zinc-950 hover:bg-emerald-950/40 border border-zinc-800 hover:border-emerald-500/80 transition flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-rose-500/20 text-rose-400 rounded shrink-0">
                  <Heart className="w-4 h-4 fill-current" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-xs text-white group-hover:text-emerald-300 transition">
                    やくそうを飲む
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    ライフを <strong className="text-emerald-400">1つ回復</strong>（現在: {stats.hp}/{stats.maxHp}）
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition shrink-0" />
            </button>

            <button
              onClick={() => onChooseRewardAndNext('attack')}
              className="p-3 rounded-xl bg-zinc-950 hover:bg-amber-950/40 border border-zinc-800 hover:border-amber-500/80 transition flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-amber-500/20 text-amber-400 rounded shrink-0">
                  <Sword className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-xs text-white group-hover:text-amber-300 transition">
                    ちからのたねをかじる
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    攻撃力が <strong className="text-amber-400">+5アップ</strong>（現在: {stats.attackPower}）
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-amber-400 group-hover:translate-x-1 transition shrink-0" />
            </button>

            <button
              onClick={() => onChooseRewardAndNext('maxhp')}
              className="p-3 rounded-xl bg-zinc-950 hover:bg-cyan-950/40 border border-zinc-800 hover:border-cyan-500/80 transition flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-cyan-500/20 text-cyan-400 rounded shrink-0">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-xs text-white group-hover:text-cyan-300 transition">
                    いのちのきのみを食べる
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    最大ライフが <strong className="text-cyan-400">+1アップ</strong> しライフも1回復
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
