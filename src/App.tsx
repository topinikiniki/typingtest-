import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, PlayerStats, ActiveTurn } from './types';
import { MONSTERS } from './data/monsters';
import { getRandomWordForStage } from './data/words';
import { handleKeyPress } from './utils/romaji';
import { sound } from './utils/audio';

import { Header } from './components/Header';
import { TitleScreen } from './components/TitleScreen';
import { CountdownScreen } from './components/CountdownScreen';
import { BattleScreen } from './components/BattleScreen';
import { StageClearScreen } from './components/StageClearScreen';
import { GameOverScreen } from './components/GameOverScreen';
import { VictoryScreen } from './components/VictoryScreen';
import { PauseScreen } from './components/PauseScreen';

const INITIAL_STATS: PlayerStats = {
  hp: 3,
  maxHp: 3,
  attackPower: 18,
  level: 1,
  exp: 0,
  nextExp: 50,
  stage: 1,
  maxStage: 10,
  gold: 0,
  combo: 0,
  maxCombo: 0,
  score: 0,
  potions: 1,
  attackBuff: 0,
  wordsTyped: 0,
  correctKeys: 0,
  missKeys: 0,
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [stats, setStats] = useState<PlayerStats>(INITIAL_STATS);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Battle states
  const [currentMonsterIndex, setCurrentMonsterIndex] = useState<number>(0);
  const [monsterHp, setMonsterHp] = useState<number>(30);
  const [turn, setTurn] = useState<ActiveTurn | null>(null);

  // Visual effects
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [playerHitAnim, setPlayerHitAnim] = useState<boolean>(false);
  const [enemyHitAnim, setEnemyHitAnim] = useState<boolean>(false);
  const [floatingDamage, setFloatingDamage] = useState<{ text: string; color: string; id: number } | null>(null);
  const [didLevelUp, setDidLevelUp] = useState<boolean>(false);

  const turnRef = useRef<ActiveTurn | null>(null);
  turnRef.current = turn;
  const gameStateRef = useRef<GameState>('TITLE');
  gameStateRef.current = gameState;

  // Helper to get current monster
  const getMonster = useCallback((stageNum: number) => {
    if (stageNum <= 10) {
      return MONSTERS[stageNum - 1] || MONSTERS[0];
    } else {
      // Endless scaling
      const base = MONSTERS[(stageNum - 1) % MONSTERS.length];
      const scale = Math.floor(stageNum / 5);
      return {
        ...base,
        name: `【狂襲】${base.name}`,
        hp: base.hp + scale * 50,
        maxHp: base.maxHp + scale * 50,
        attack: base.attack + scale * 10,
        timeLimit: Math.max(4.0, base.timeLimit - scale * 0.3),
        exp: base.exp * 2,
        gold: base.gold * 2,
      };
    }
  }, []);

  const currentMonster = getMonster(stats.stage);

  // Trigger floating damage text
  const showDamage = (text: string, color: string) => {
    setFloatingDamage({ text, color, id: Date.now() });
    setTimeout(() => {
      setFloatingDamage((prev) => (prev?.text === text ? null : prev));
    }, 900);
  };

  // Setup next turn / word
  const setupTurn = useCallback((stageNum: number, currentMon: typeof currentMonster) => {
    const word = getRandomWordForStage(stageNum);
    setTurn({
      word,
      typedIndex: 0,
      currentMisses: 0,
      maxAllowedMisses: 3,
      timeLeft: currentMon.timeLimit,
      maxTime: currentMon.timeLimit,
      status: 'TYPING',
    });
    setPlayerHitAnim(false);
    setEnemyHitAnim(false);
  }, []);

  // Start new game
  const handleStartGame = () => {
    sound.playCorrectWordSound?.();
    const firstMon = getMonster(1);
    setStats(INITIAL_STATS);
    setCurrentMonsterIndex(0);
    setMonsterHp(firstMon.hp);
    setupTurn(1, firstMon);
    setGameState('COUNTDOWN');
  };

  // Retry current stage from beginning
  const handleRetryStage = () => {
    sound.playCorrectWordSound?.();
    const currentMon = getMonster(stats.stage);
    setStats((prev) => ({
      ...prev,
      hp: prev.maxHp,
      combo: 0,
    }));
    setMonsterHp(currentMon.hp);
    setupTurn(stats.stage, currentMon);
    setGameState('COUNTDOWN');
  };

  // Pause handlers
  const handlePause = useCallback(() => {
    if (gameStateRef.current === 'BATTLE') {
      sound.playCorrectWordSound?.();
      setGameState('PAUSE');
    }
  }, []);

  const handleResumeFromPause = useCallback(() => {
    sound.playCorrectWordSound?.();
    setGameState('COUNTDOWN');
  }, []);

  const handleQuitToTitle = useCallback(() => {
    sound.playCorrectWordSound?.();
    setGameState('TITLE');
  }, []);

  // ESC key listener for pause/resume
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (gameStateRef.current === 'BATTLE') {
          sound.playCorrectWordSound?.();
          setGameState('PAUSE');
        } else if (gameStateRef.current === 'PAUSE') {
          sound.playCorrectWordSound?.();
          setGameState('COUNTDOWN');
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Enemy attack logic
  const handleEnemyAttack = useCallback((reason?: string) => {
    if (turnRef.current?.status !== 'TYPING' && turnRef.current?.status !== 'TIME_OUT') return;

    sound.playEnemyAttack();
    setIsShaking(true);
    setEnemyHitAnim(true);
    setTimeout(() => setIsShaking(false), 450);

    setTurn((prev) => (prev ? { ...prev, status: 'ENEMY_ATTACK' } : null));

    showDamage(`-1 LIFE ${reason ? `(${reason})` : ''}`, 'text-rose-500 font-mono font-bold');

    setStats((prev) => {
      const nextHp = Math.max(0, prev.hp - 1);
      if (nextHp === 0) {
        sound.playGameOver();
        setTimeout(() => setGameState('GAME_OVER'), 700);
      } else {
        setTimeout(() => {
          if (gameStateRef.current === 'BATTLE') {
            setupTurn(prev.stage, currentMonster);
          }
        }, 700);
      }
      return {
        ...prev,
        hp: nextHp,
        combo: 0, // reset combo
      };
    });
  }, [currentMonster, setupTurn]);

  // Timer countdown hook
  useEffect(() => {
    if (gameState !== 'BATTLE' || turn?.status !== 'TYPING') return;

    const timer = setInterval(() => {
      setTurn((prev) => {
        if (!prev || prev.status !== 'TYPING') return prev;
        const nextTime = prev.timeLeft - 0.1;
        if (nextTime <= 0) {
          clearInterval(timer);
          // Trigger time out
          setTimeout(() => handleEnemyAttack('時間切れ！'), 10);
          return { ...prev, timeLeft: 0, status: 'TIME_OUT' };
        }
        return { ...prev, timeLeft: nextTime };
      });
    }, 100);

    return () => clearInterval(timer);
  }, [gameState, turn?.status, handleEnemyAttack]);

  // Player attack logic
  const handlePlayerAttack = useCallback(() => {
    if (turnRef.current?.status !== 'TYPING') return;

    sound.playPlayerAttack();
    setPlayerHitAnim(true);
    setTurn((prev) => (prev ? { ...prev, status: 'PLAYER_ATTACK' } : null));

    setStats((prev) => {
      const nextCombo = prev.combo + 1;
      const comboBonus = Math.floor(nextCombo / 3) * 4;
      const dmg = prev.attackPower + prev.attackBuff + comboBonus;

      showDamage(`+${dmg} DMG! ${comboBonus > 0 ? `(COMBO +${comboBonus})` : ''}`, 'text-amber-400 font-mono');

      const nextMonHp = Math.max(0, monsterHp - dmg);
      setMonsterHp(nextMonHp);

      const newWordsTyped = prev.wordsTyped + 1;
      const newScore = prev.score + dmg * 2 + nextCombo * 5;
      const newMaxCombo = Math.max(prev.maxCombo, nextCombo);

      if (nextMonHp === 0) {
        // Monster Defeated!
        sound.playDefeatMonster();
        const earnedExp = currentMonster.exp;
        const earnedGold = currentMonster.gold;
        const totalExp = prev.exp + earnedExp;

        let isLvUp = false;
        let newLv = prev.level;
        let newMaxHp = prev.maxHp;
        let newAtk = prev.attackPower;
        let newNextExp = prev.nextExp;

        if (totalExp >= prev.nextExp) {
          isLvUp = true;
          sound.playLevelUp();
          newLv += 1;
          newAtk += 4;
          newNextExp = Math.floor(prev.nextExp * 1.6);
        }

        setDidLevelUp(isLvUp);

        setTimeout(() => {
          if (prev.stage >= prev.maxStage && prev.maxStage === 10) {
            setGameState('VICTORY');
          } else {
            setGameState('STAGE_CLEAR');
          }
        }, 800);

        return {
          ...prev,
          hp: isLvUp ? newMaxHp : prev.hp, // full heal on level up
          maxHp: newMaxHp,
          attackPower: newAtk,
          level: newLv,
          exp: totalExp,
          nextExp: newNextExp,
          gold: prev.gold + earnedGold,
          combo: nextCombo,
          maxCombo: newMaxCombo,
          score: newScore,
          wordsTyped: newWordsTyped,
        };
      } else {
        // Next word for same monster
        setTimeout(() => {
          if (gameStateRef.current === 'BATTLE') {
            setupTurn(prev.stage, currentMonster);
          }
        }, 550);

        return {
          ...prev,
          combo: nextCombo,
          maxCombo: newMaxCombo,
          score: newScore,
          wordsTyped: newWordsTyped,
        };
      }
    });
  }, [monsterHp, currentMonster, setupTurn]);

  // Keyboard input handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'BATTLE' || turnRef.current?.status !== 'TYPING') return;

      // Ignore modifier keys and shortcuts
      if (e.ctrlKey || e.altKey || e.metaKey || e.key.length > 1) return;

      const currentT = turnRef.current;
      if (!currentT) return;

      const res = handleKeyPress(currentT.word.romaji, currentT.typedIndex, e.key);

      if (res.isMatch) {
        sound.playType();
        setStats((prev) => ({ ...prev, correctKeys: prev.correctKeys + 1 }));

        if (res.nextIndex >= res.updatedRomaji.length) {
          // Finished word!
          handlePlayerAttack();
        } else {
          setTurn((prev) =>
            prev
              ? {
                  ...prev,
                  word: { ...prev.word, romaji: res.updatedRomaji },
                  typedIndex: res.nextIndex,
                }
              : null
          );
        }
      } else {
        // Missed key!
        sound.playMiss();
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 200);

        setStats((prev) => ({ ...prev, missKeys: prev.missKeys + 1 }));

        const nextMisses = currentT.currentMisses + 1;
        // "３回までミスOKで" -> 4回目のミスで被弾！
        if (nextMisses > currentT.maxAllowedMisses) {
          handleEnemyAttack('ミス3回上限オーバー！');
        } else {
          setTurn((prev) => (prev ? { ...prev, currentMisses: nextMisses } : null));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, handlePlayerAttack, handleEnemyAttack]);

  // Stage clear reward choice
  const handleChooseReward = (rewardType: 'heal' | 'attack' | 'maxhp') => {
    sound.playCorrectWordSound?.();
    const nextStageNum = stats.stage + 1;
    const nextMon = getMonster(nextStageNum);

    setStats((prev) => {
      let nextHp = prev.hp;
      let nextMaxHp = prev.maxHp;
      let nextAtk = prev.attackPower;

      if (rewardType === 'heal') {
        nextHp = Math.min(prev.maxHp, prev.hp + 1);
      } else if (rewardType === 'attack') {
        nextAtk += 5;
      } else if (rewardType === 'maxhp') {
        nextMaxHp += 1;
        nextHp += 1;
      }

      return {
        ...prev,
        stage: nextStageNum,
        hp: nextHp,
        maxHp: nextMaxHp,
        attackPower: nextAtk,
      };
    });

    setMonsterHp(nextMon.hp);
    setupTurn(nextStageNum, nextMon);
    setGameState('COUNTDOWN');
  };

  // Endless mode trigger
  const handleEndlessMode = () => {
    sound.playCorrectWordSound?.();
    const nextStageNum = stats.stage + 1;
    const nextMon = getMonster(nextStageNum);

    setStats((prev) => ({
      ...prev,
      stage: nextStageNum,
      maxStage: 999,
      hp: prev.maxHp, // full heal for endless start
    }));

    setMonsterHp(nextMon.hp);
    setupTurn(nextStageNum, nextMon);
    setGameState('COUNTDOWN');
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-zinc-950 text-zinc-100 font-sans antialiased selection:bg-cyan-500 selection:text-zinc-950">
      {/* Persistent Header */}
      <Header
        stats={stats}
        soundEnabled={soundEnabled}
        onToggleSound={() => {
          sound.enabled = !soundEnabled;
          setSoundEnabled(!soundEnabled);
        }}
        showPauseButton={gameState === 'BATTLE'}
        onPause={handlePause}
      />

      {/* Main Game Screen View */}
      <main className="flex-1 flex flex-col relative overflow-hidden min-h-0">
        {gameState === 'TITLE' && <TitleScreen onStartGame={handleStartGame} />}

        {gameState === 'COUNTDOWN' && (
          <CountdownScreen
            monster={currentMonster}
            stageNum={stats.stage}
            onComplete={() => setGameState('BATTLE')}
          />
        )}

        {gameState === 'BATTLE' && turn && (
          <BattleScreen
            monster={currentMonster}
            monsterHp={monsterHp}
            turn={turn}
            isShaking={isShaking}
            playerHitAnim={playerHitAnim}
            enemyHitAnim={enemyHitAnim}
            floatingDamage={floatingDamage}
          />
        )}

        {gameState === 'PAUSE' && (
          <PauseScreen
            stage={stats.stage}
            onResume={handleResumeFromPause}
            onRetryStage={handleRetryStage}
            onQuitToTitle={handleQuitToTitle}
          />
        )}

        {gameState === 'STAGE_CLEAR' && (
          <StageClearScreen
            monster={currentMonster}
            stats={stats}
            didLevelUp={didLevelUp}
            onChooseRewardAndNext={handleChooseReward}
          />
        )}

        {gameState === 'GAME_OVER' && (
          <GameOverScreen
            stats={stats}
            onRetryStage={handleRetryStage}
            onRestartGame={handleStartGame}
          />
        )}

        {gameState === 'VICTORY' && (
          <VictoryScreen
            stats={stats}
            onRestart={handleStartGame}
            onEndlessMode={handleEndlessMode}
          />
        )}
      </main>
    </div>
  );
}
