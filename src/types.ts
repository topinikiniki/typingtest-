export interface Monster {
  id: string;
  name: string;
  title: string;
  hp: number;
  maxHp: number;
  attack: number;
  timeLimit: number; // in seconds
  exp: number;
  gold: number;
  imageEmoji: string;
  bgGradient: string;
  colorTheme: string;
  desc: string;
}

export interface WordItem {
  id: string;
  japanese: string;
  kana: string;
  romaji: string;
  category: 'じゅもん' | 'こうげき' | 'どうぐ' | 'ぼうぎょ' | 'めいぜりふ' | 'モンスター';
  difficulty: 1 | 2 | 3 | 4 | 5; // 1: easy short, 5: long boss words
}

export type GameState = 'TITLE' | 'COUNTDOWN' | 'BATTLE' | 'PAUSE' | 'STAGE_CLEAR' | 'GAME_OVER' | 'VICTORY';

export interface PlayerStats {
  hp: number;
  maxHp: number;
  attackPower: number;
  level: number;
  exp: number;
  nextExp: number;
  stage: number;
  maxStage: number;
  gold: number;
  combo: number;
  maxCombo: number;
  score: number;
  potions: number; // heals 50 HP
  attackBuff: number; // extra dmg
  wordsTyped: number;
  correctKeys: number;
  missKeys: number;
}

export interface ActiveTurn {
  word: WordItem;
  typedIndex: number; // index in target romaji
  currentMisses: number; // misses in this turn (up to 3 OK)
  maxAllowedMisses: number; // default 3
  timeLeft: number;
  maxTime: number;
  status: 'TYPING' | 'PLAYER_ATTACK' | 'ENEMY_ATTACK' | 'TIME_OUT';
}
