export type GameScreen =
  | 'WELCOME'
  | 'CHARACTER_SELECT'
  | 'MAKEUP_ROOM'
  | 'FINAL_REVEAL'
  | 'GALLERY'
  | 'ACCOUNT';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface UserAccountProfile {
  displayName: string;
  email: string;
  favoriteStyle: string;
  avatarColor: string;
}

export interface AppSettings {
  sparklesEnabled: boolean;
  showHints: boolean;
}

export type ToolMode = 'MAKEUP' | 'STYLE';

export type MakeupCategory =
  | 'foundation'
  | 'blush'
  | 'highlighter'
  | 'eyeshadow'
  | 'eyeliner'
  | 'mascara'
  | 'brows'
  | 'lipstick'
  | 'facegems';

export type StyleCategory =
  | 'hairstyle'
  | 'haircolor'
  | 'headwear'
  | 'earrings'
  | 'necklace';

export type ActiveTool = MakeupCategory | StyleCategory;

export interface LevelGoalItem {
  id: string;
  label: string;
  check: (look: MakeoverLook) => boolean;
}

export interface CharacterProfile {
  id: string;
  level: number;
  name: string;
  heritage: string;
  themeTitle: string;
  vibeNote: string;
  skinBase: string;
  skinShadow: string;
  skinHighlight: string;
  naturalLip: string;
  naturalLipLine: string;
  eyeColorOuter: string;
  eyeColorInner: string;
  browColor: string;
  defaultHairstyle: string;
  defaultHaircolor: string;
  defaultFoundation: string;
  outfitPrimary: string;
  outfitAccent: string;
  faceShape: 'heart' | 'oval' | 'sculpted';
  eyeShape: 'doe' | 'almond' | 'cat' | 'graceful';
  hasBeautyMark?: boolean;
  hasFreckles?: boolean;
  hasBindi?: boolean;
  goals: LevelGoalItem[];
}

export interface MakeoverLook {
  foundation: string | null;
  foundationIntensity: number;
  blush: string | null;
  blushIntensity: number;
  highlighter: string | null;
  highlighterIntensity: number;
  eyeshadow: string | null;
  eyeshadowIntensity: number;
  eyeliner: string | null;
  mascara: string | null;
  brows: string | null;
  lipstick: string | null;
  lipstickIntensity: number;
  facegems: string | null;
  hairstyle: string;
  haircolor: string;
  headwear: string | null;
  earrings: string | null;
  necklace: string | null;
}

export interface ColorSwatch {
  id: string;
  name: string;
  color: string;
  secondaryColor?: string;
  shimmer?: boolean;
  unlockStars?: number;
}

export interface EyelinerOption {
  id: string;
  name: string;
  color: string;
  style: 'classic' | 'cat' | 'double' | 'soft';
  unlockStars?: number;
}

export interface MascaraOption {
  id: string;
  name: string;
  color: string;
  volume: 'natural' | 'doll' | 'dramatic';
}

export interface HairStyleOption {
  id: string;
  name: string;
  unlockStars?: number;
}

export interface AccessoryOption {
  id: string;
  name: string;
  previewColor: string;
  unlockStars?: number;
}

export interface SalonReward {
  id: string;
  title: string;
  description: string;
  requiredStars: number;
  badgeColor: string;
}

export interface SavedStarsMap {
  [characterId: string]: number;
}

export interface SparkleBurst {
  id: number;
  x: number;
  y: number;
  color: string;
}

export interface GalleryEntry {
  id: string;
  characterId: string;
  look: MakeoverLook;
  stars: number;
  difficulty: DifficultyLevel;
  pointsEarned: number;
  createdAt: number;
}

