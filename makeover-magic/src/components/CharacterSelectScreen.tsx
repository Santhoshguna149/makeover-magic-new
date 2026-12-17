import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Check,
  ChevronRight,
  Gift,
  Images,
  Lock,
  Music,
  Star,
  User,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  CHARACTERS,
  createInitialLook,
  SALON_REWARDS,
} from '../data/salonData';
import {
  CharacterProfile,
  DifficultyLevel,
  SavedStarsMap,
} from '../types/game';
import { getUnlockedRewards } from '../utils/rating';
import { soundEngine } from '../utils/sound';
import { CharacterCanvas } from './CharacterCanvas';

interface CharacterSelectScreenProps {
  onBack: () => void;
  onOpenAccount: () => void;
  onOpenGallery: () => void;
  onSelectCharacter: (character: CharacterProfile) => void;
  savedStars: SavedStarsMap;
  totalPoints: number;
  difficulty: DifficultyLevel;
  onSelectDifficulty: (difficulty: DifficultyLevel) => void;
  avatarColor: string;
  muted: boolean;
  onToggleMute: () => void;
  musicMuted: boolean;
  onToggleMusic: () => void;
}

const DIFFICULTY_OPTIONS: {
  id: DifficultyLevel;
  label: string;
  hint: string;
}[] = [
  { id: 'easy', label: 'Easy', hint: 'Relaxed styling · Standard 1× pts' },
  {
    id: 'medium',
    label: 'Medium',
    hint: 'Style goals count toward stars · 1.25× pts',
  },
  {
    id: 'hard',
    label: 'Hard',
    hint: '60s Runway Rush timer · Strict goals · 1.5× pts',
  },
];

export const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({
  onBack,
  onOpenAccount,
  onOpenGallery,
  onSelectCharacter,
  savedStars,
  totalPoints,
  difficulty,
  onSelectDifficulty,
  avatarColor,
  muted,
  onToggleMute,
  musicMuted,
  onToggleMusic,
}) => {
  const [showRewardsModal, setShowRewardsModal] = useState(false);

  const totalStars = Object.values(savedStars).reduce((a, b) => a + b, 0);
  const unlockedRewards = getUnlockedRewards(totalStars);
  const activeDiffInfo =
    DIFFICULTY_OPTIONS.find((d) => d.id === difficulty) || DIFFICULTY_OPTIONS[0];

  return (
    <div className="relative flex flex-col h-full w-full bg-gradient-to-b from-[#FFF5F8] to-[#FCE7F3]">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-1.5 px-3 pt-3 pb-2 shrink-0 border-b border-[#F5D0E0]/70 bg-white/75 backdrop-blur-sm">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to welcome"
          className="min-h-[44px] min-w-[40px] flex items-center justify-center rounded-full text-[#6B2D4E] hover:bg-pink-50 active:scale-95 transition-transform cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <h2 className="font-display text-lg font-bold text-[#3B172B] truncate">
          Choose Your Model
        </h2>

        <div className="flex items-center gap-1 shrink-0">
          <div className="flex items-center gap-1 text-xs font-semibold text-[#6B2D4E] tabular-nums pr-0.5">
            <Award className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{totalPoints.toLocaleString()}</span>
          </div>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Open user account"
            title="My Account"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-white border-2 border-white shadow-sm active:scale-95 transition-transform cursor-pointer"
            style={{ backgroundColor: avatarColor || '#DB2777' }}
          >
            <User className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicMuted ? 'Turn music on' : 'Turn music off'}
            className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full hover:bg-pink-50 active:scale-95 transition-transform cursor-pointer ${
              musicMuted ? 'text-[#B87D9B]' : 'text-[#DB2777]'
            }`}
          >
            <Music className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-[#6B2D4E] hover:bg-pink-50 active:scale-95 transition-transform cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Difficulty + Rewards / Gallery Toolbar */}
      <div className="px-4 pt-3 pb-2 shrink-0 bg-white/55 border-b border-[#F5D0E0]/60 flex flex-col gap-2">
        <div
          role="radiogroup"
          aria-label="Select difficulty"
          className="grid grid-cols-3 gap-1 p-1 bg-[#FDF2F8] rounded-xl border border-[#F5D0E0]"
        >
          {DIFFICULTY_OPTIONS.map((opt) => {
            const active = difficulty === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  soundEngine.playTap();
                  onSelectDifficulty(opt.id);
                }}
                className={`min-h-[34px] rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#DB2777] text-white shadow-sm'
                    : 'text-[#6B2D4E] hover:bg-white/70'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-medium text-[#7A3F5D] truncate">
            {activeDiffInfo.hint}
          </p>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setShowRewardsModal(true);
              }}
              className="min-h-[32px] px-2.5 rounded-lg bg-white border border-[#F3D5E3] text-[#9D174D] text-[11px] font-semibold flex items-center gap-1 shadow-xs hover:border-[#F472B6] cursor-pointer tabular-nums"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>
                {unlockedRewards.length}/{SALON_REWARDS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onOpenGallery();
              }}
              className="min-h-[32px] px-2.5 rounded-lg bg-white border border-[#F3D5E3] text-[#6B2D4E] text-[11px] font-semibold flex items-center gap-1 shadow-xs hover:border-[#F472B6] cursor-pointer"
            >
              <Images className="w-3.5 h-3.5" />
              <span>Gallery</span>
            </button>
          </div>
        </div>
      </div>

      {/* Character Cards List */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 flex flex-col gap-3">
        <p className="text-xs text-[#7A3F5D] px-1 tabular-nums">
          {CHARACTERS.length} Models · Earn {totalStars}★ to unlock boutique makeup kits
        </p>

        {CHARACTERS.map((char) => {
          const stars = savedStars[char.id] || 0;
          const bareLook = createInitialLook(char);

          return (
            <button
              key={char.id}
              type="button"
              onClick={() => onSelectCharacter(char)}
              className={`w-full text-left rounded-2xl p-3 bg-white border transition-all active:scale-[0.99] flex items-center gap-3.5 shadow-sm cursor-pointer ${
                char.level === 1
                  ? 'border-[#F472B6] shadow-[0_6px_20px_-8px_rgba(219,39,119,0.22)]'
                  : 'border-[#F3D5E3] hover:border-[#F472B6]'
              }`}
            >
              {/* Live SVG Bare Portrait Preview */}
              <div className="w-[82px] h-[98px] rounded-xl overflow-hidden bg-[#FFF5F8] border border-[#F8DCE8] shrink-0">
                <CharacterCanvas
                  character={char}
                  look={bareLook}
                  className="w-full h-full"
                />
              </div>

              {/* Character Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] text-[#8B4D6B] truncate">
                  <span className="font-semibold shrink-0">Level {char.level}</span>
                  <span aria-hidden="true">·</span>
                  <span className="shrink-0">{char.heritage}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{char.themeTitle}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#3B172B] leading-tight mt-0.5">
                  {char.name}
                </h3>

                <p className="text-xs text-[#6B4458] line-clamp-2 mt-1 leading-snug">
                  {char.vibeNote}
                </p>

                {/* Star Rating Row */}
                <div className="flex items-center gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`w-3.5 h-3.5 ${
                        n <= stars
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-[#E9D4DF]'
                      }`}
                    />
                  ))}
                  <span className="ml-1.5 text-[11px] font-medium text-[#8B4D6B] tabular-nums">
                    {stars > 0 ? `${stars}/5 Best` : 'Ready'}
                  </span>
                </div>
              </div>

              {/* Action Chevron */}
              <div className="w-9 h-9 rounded-full bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
                <ChevronRight className="w-5 h-5" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Rewards Showcase Modal */}
      {showRewardsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Salon Star Rewards"
          className="absolute inset-0 z-30 bg-[#3B172B]/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[360px] max-h-[85%] rounded-3xl bg-[#FFF8FA] border-2 border-white shadow-2xl p-4 flex flex-col gap-3 animate-gentle-pop">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[#3B172B]">
                  Star Unlock Rewards
                </h3>
                <p className="text-xs text-[#8B4D6B] tabular-nums">
                  {totalStars}★ earned · {unlockedRewards.length} of{' '}
                  {SALON_REWARDS.length} kits unlocked
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setShowRewardsModal(false);
                }}
                aria-label="Close rewards"
                className="min-h-[40px] min-w-[40px] rounded-full bg-white border border-[#F3D5E3] flex items-center justify-center text-[#6B2D4E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto flex flex-col gap-2.5 pr-0.5">
              {SALON_REWARDS.map((rw) => {
                const isUnlocked = totalStars >= rw.requiredStars;
                return (
                  <div
                    key={rw.id}
                    className={`rounded-2xl p-3 border flex items-center gap-3 ${
                      isUnlocked
                        ? 'bg-white border-[#F9A8D4]'
                        : 'bg-[#FFF5F8]/70 border-[#EBD2DE] opacity-85'
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                      style={{
                        backgroundColor: isUnlocked ? rw.badgeColor : '#C9A8B8',
                      }}
                    >
                      {isUnlocked ? (
                        <Check className="w-5 h-5" strokeWidth={2.5} />
                      ) : (
                        <Lock className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-bold text-[#3B172B] truncate">
                          {rw.title}
                        </p>
                        <span
                          className={`text-[11px] font-bold shrink-0 tabular-nums ${
                            isUnlocked ? 'text-[#059669]' : 'text-[#9D174D]'
                          }`}
                        >
                          {isUnlocked ? 'Unlocked' : `${rw.requiredStars}★`}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#6B3A54] mt-0.5 leading-snug">
                        {rw.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
