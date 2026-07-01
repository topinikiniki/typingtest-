import React from 'react';
import { Play, RotateCcw, Home, ShieldAlert } from 'lucide-react';

interface PauseScreenProps {
  stage: number;
  onResume: () => void;
  onRetryStage: () => void;
  onQuitToTitle: () => void;
}

export const PauseScreen: React.FC<PauseScreenProps> = ({
  stage,
  onResume,
  onRetryStage,
  onQuitToTitle,
}) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 text-center select-none overflow-hidden min-h-0 bg-black/60 backdrop-blur-sm z-20">
      <div className="max-w-md w-full bg-zinc-900/95 border border-amber-500/40 rounded-2xl p-6 shadow-2xl relative overflow-hidden flex flex-col justify-center space-y-6">
        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-widest uppercase mb-3">
            <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
            <span>PAUSED</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            一時停止中
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1">
            STAGE {stage} のクエストを中断しています
          </p>
        </div>

        {/* Buttons */}
        <div className="space-y-3 pt-2">
          <button
            onClick={onResume}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-zinc-950 font-black text-base tracking-widest uppercase shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 border border-amber-300"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>ゲームを再開する (ESC)</span>
          </button>

          <button
            onClick={onRetryStage}
            className="w-full py-3 px-6 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold text-sm tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 border border-zinc-700"
          >
            <RotateCcw className="w-4 h-4 text-cyan-400" />
            <span>このステージを最初からやり直す</span>
          </button>

          <button
            onClick={onQuitToTitle}
            className="w-full py-2.5 px-4 rounded-xl bg-transparent hover:bg-zinc-800/50 text-zinc-500 hover:text-zinc-300 font-medium text-xs tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 pt-4"
          >
            <Home className="w-3.5 h-3.5" />
            <span>タイトル画面に戻る</span>
          </button>
        </div>
      </div>
    </div>
  );
};
