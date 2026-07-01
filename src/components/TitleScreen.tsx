import React from 'react';
import { Shield, Zap, Keyboard, Heart, Sparkles, Play } from 'lucide-react';

interface TitleScreenProps {
  onStartGame: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStartGame }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 text-center select-none overflow-hidden min-h-0">
      <div className="max-w-xl w-full bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden flex flex-col justify-between">
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div>
          {/* Title Art */}
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-2xl border border-cyan-500/30 mb-4 shadow-inner">
            <span className="text-4xl drop-shadow-md animate-pulse">⚔️</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1 flex items-center justify-center gap-3">
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
              TYPING QUEST RPG
            </span>
          </h1>
          <p className="text-zinc-400 font-bold text-xs sm:text-sm mb-6 tracking-wider font-mono">
            〜 制限時間内に言葉を叩いてモンスターを討伐せよ 〜
          </p>

          {/* Rule Box */}
          <div className="bg-zinc-950/80 rounded-xl p-4 border border-zinc-800/80 text-left mb-6 space-y-2.5 text-xs">
            <div className="flex items-start gap-2.5 text-zinc-300">
              <div className="p-1 bg-amber-500/20 text-amber-400 rounded shrink-0 mt-0.5">
                <Zap className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="font-bold text-white">スピードバトル：</span>
                <span>カウントダウン後に出現するローマ字を入力して敵に攻撃せよ！</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-zinc-300">
              <div className="p-1 bg-emerald-500/20 text-emerald-400 rounded shrink-0 mt-0.5">
                <Shield className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="font-bold text-emerald-300">ミス3回までOK：</span>
                <span>1ターンにつき<strong className="text-emerald-400 underline underline-offset-2">ミス3回までセーフ！</strong> 4回目や時間切れで敵の反撃を喰らうぞ。</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-zinc-300">
              <div className="p-1 bg-rose-500/20 text-rose-400 rounded shrink-0 mt-0.5">
                <Heart className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="font-bold text-rose-300">サバイバル：</span>
                <span>連続正解でコンボボーナス！全10階層の最奥にいるボスを討伐せよ！</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-zinc-400 pt-2 border-t border-zinc-800/80 text-[11px] font-mono">
              <div className="p-1 bg-zinc-800 text-zinc-300 rounded shrink-0 mt-0.5">
                <Keyboard className="w-3 h-3" />
              </div>
              <span>si/shi, ti/chi, tu/tsu など柔軟な日本語ローマ字入力に対応。</span>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={onStartGame}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-zinc-950 font-black text-base tracking-widest uppercase shadow-xl hover:shadow-cyan-500/25 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2.5 border border-cyan-300/40 group"
        >
          <Play className="w-4 h-4 fill-current transition-transform group-hover:scale-110" />
          <span>冒険をはじめる</span>
          <Sparkles className="w-4 h-4 text-zinc-900 animate-spin" />
        </button>
      </div>
    </div>
  );
};
