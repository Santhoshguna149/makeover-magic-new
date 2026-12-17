import React from 'react';
import { Award, Images, Music, Play, User, Volume2, VolumeX } from 'lucide-react';
import { CHARACTERS, createInitialLook } from '../data/salonData';
import { MakeoverLook, SavedStarsMap } from '../types/game';
import { getSalonRank } from '../utils/rating';
import { CharacterCanvas } from './CharacterCanvas';

interface WelcomeScreenProps {
  onPlay: () => void;
  onOpenGallery: () => void;
  onOpenAccount: () => void;
  muted: boolean;
  onToggleMute: () => void;
  musicMuted: boolean;
  onToggleMusic: () => void;
  savedStars: SavedStarsMap;
  totalPoints: number;
  galleryCount: number;
  avatarColor: string;
}

const HERO_PREVIEW_LOOK: MakeoverLook = {
  ...createInitialLook(CHARACTERS[0]),
  foundation: 'porcelain',
  blush: 'petal',
  highlighter: 'champagne-beam',
  eyeshadow: 'rose-quartz',
  eyeliner: 'classic-black',
  mascara: 'doll-black',
  lipstick: 'bubblegum',
  hairstyle: 'waves',
  haircolor: 'strawberry',
  headwear: 'tiara',
  earrings: 'pearls',
  necklace: 'pearl-strand',
};

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onPlay,
  onOpenGallery,
  onOpenAccount,
  muted,
  onToggleMute,
  musicMuted,
  onToggleMusic,
  savedStars,
  totalPoints,
  galleryCount,
  avatarColor,
}) => {
  const totalStars = Object.values(savedStars).reduce((a, b) => a + b, 0);
  const maxStars = CHARACTERS.length * 5;
  const rank = getSalonRank(totalPoints);

  return (
    <div className="relative flex flex-col justify-between h-full w-full px-5 pt-3 pb-4 bg-gradient-to-b from-[#FFF5F8] via-[#FFEBF2] to-[#FCE7F3] overflow-hidden">
      {/* Top utility row */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6B2D4E] tabular-nums">
          <Award className="w-4 h-4 text-amber-500 shrink-0" />
          <span>{totalPoints.toLocaleString()} pts</span>
          <span aria-hidden="true" className="text-[#B87D9B]">·</span>
          <span className="font-medium text-[#8B4D6B]">{rank}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Open user account"
            title="My Account"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-white shadow-sm border-2 border-white active:scale-95 transition-transform cursor-pointer"
            style={{ backgroundColor: avatarColor || '#DB2777' }}
          >
            <User className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicMuted ? 'Turn music on' : 'Turn music off'}
            title={musicMuted ? 'Music Off' : 'Music On'}
            className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/85 shadow-sm border border-[#F5D0E0] active:scale-95 transition-transform cursor-pointer ${
              musicMuted ? 'text-[#B87D9B]' : 'text-[#DB2777]'
            }`}
          >
            <Music className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={muted ? 'SFX Off' : 'SFX On'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/85 text-[#8B2E5D] shadow-sm border border-[#F5D0E0] active:scale-95 transition-transform cursor-pointer"
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Center Logo & Featured Portrait */}
      <div className="flex flex-col items-center text-center my-auto py-1 z-10">
        {/* Salon Crest Emblem */}
        <div className="mb-2">
          <svg
            width="50"
            height="38"
            viewBox="0 0 64 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="mx-auto"
          >
            <circle
              cx="32"
              cy="24"
              r="20"
              fill="#FFFFFF"
              stroke="#EC4899"
              strokeWidth="2.5"
            />
            <circle
              cx="32"
              cy="24"
              r="15"
              fill="#FDF2F8"
              stroke="#F9A8D4"
              strokeWidth="1.5"
            />
            <rect x="27" y="22" width="10" height="12" rx="2" fill="#F472B6" />
            <path d="M29 22 L29 14 L35 11 L35 22 Z" fill="#DB2777" />
            <path d="M28 22 H36" stroke="#FBBF24" strokeWidth="2" />
            <path d="M12 10 L13.5 13.5 L17 15 L13.5 16.5 L12 20 L10.5 16.5 L7 15 L10.5 13.5 Z" fill="#F59E0B" />
            <path d="M52 28 L53 30.5 L55.5 31.5 L53 32.5 L52 35 L51 32.5 L48.5 31.5 L51 30.5 Z" fill="#EC4899" />
          </svg>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#3B172B] leading-none text-balance">
          Makeover Magic
        </h1>
        <p className="mt-1.5 text-sm text-[#7A3F5D] max-w-[270px] leading-snug">
          Mix pastel shades, style dreamy hair, and craft runway looks.
        </p>

        {/* Vanity Mirror Portrait Preview */}
        <div className="relative mt-4 w-[184px] h-[220px] sm:w-[204px] sm:h-[242px] rounded-[110px] p-2 bg-gradient-to-b from-[#FDE68A] via-[#F9A8D4] to-[#F472B6] shadow-[0_16px_40px_-12px_rgba(219,39,119,0.28)]">
          <div className="w-full h-full rounded-[102px] overflow-hidden bg-white border-2 border-white">
            <CharacterCanvas
              character={CHARACTERS[0]}
              look={HERO_PREVIEW_LOOK}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Bottom CTA Area */}
      <div className="flex flex-col items-center gap-2.5 z-10">
        {totalStars > 0 && (
          <p className="text-xs font-medium text-[#7A3F5D] tabular-nums">
            Salon Collection · {totalStars} of {maxStars} Stars Earned
          </p>
        )}

        <div className="w-full flex items-center gap-2.5">
          <button
            type="button"
            onClick={onPlay}
            className="flex-1 min-h-[54px] rounded-2xl bg-[#DB2777] hover:bg-[#BE185D] active:scale-[0.98] text-white font-semibold text-lg shadow-[0_10px_24px_-6px_rgba(219,39,119,0.48)] flex items-center justify-center gap-2.5 transition-all cursor-pointer whitespace-nowrap"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Play</span>
          </button>

          <button
            type="button"
            onClick={onOpenGallery}
            aria-label="Open Makeover Gallery"
            className="min-h-[54px] px-4 rounded-2xl bg-white hover:bg-[#FFF9FB] active:scale-[0.98] text-[#9D174D] border border-[#F3C5DA] font-semibold text-sm shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap tabular-nums"
          >
            <Images className="w-5 h-5" />
            <span>Gallery{galleryCount > 0 ? ` (${galleryCount})` : ''}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
