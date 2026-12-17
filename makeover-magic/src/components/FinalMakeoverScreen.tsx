import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Download,
  Eye,
  EyeOff,
  Gift,
  Images,
  Pencil,
  RotateCcw,
  Star,
} from 'lucide-react';
import {
  CharacterProfile,
  DifficultyLevel,
  MakeoverLook,
  SalonReward,
} from '../types/game';
import { saveMakeoverAsPng } from '../utils/exportImage';
import { evaluateMakeover } from '../utils/rating';
import { soundEngine } from '../utils/sound';
import { CharacterCanvas } from './CharacterCanvas';

interface FinalMakeoverScreenProps {
  character: CharacterProfile;
  look: MakeoverLook;
  difficulty: DifficultyLevel;
  hasNextCharacter: boolean;
  totalPoints: number;
  pointsAwardedThisLook: number;
  newlyUnlockedRewards: SalonReward[];
  onEditLook: () => void;
  onPlayAgain: () => void;
  onNextCharacter: () => void;
  onOpenGallery: () => void;
}

export const FinalMakeoverScreen: React.FC<FinalMakeoverScreenProps> = ({
  character,
  look,
  difficulty,
  hasNextCharacter,
  totalPoints,
  pointsAwardedThisLook,
  newlyUnlockedRewards,
  onEditLook,
  onPlayAgain,
  onNextCharacter,
  onOpenGallery,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [showBefore, setShowBefore] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const rating = evaluateMakeover(character, look, difficulty);

  useEffect(() => {
    soundEngine.playFanfare();
    if (newlyUnlockedRewards.length > 0) {
      const timer = window.setTimeout(() => {
        soundEngine.playRewardUnlock();
      }, 420);
      return () => window.clearTimeout(timer);
    }
  }, [newlyUnlockedRewards.length]);

  const handleSaveImage = async () => {
    if (!svgRef.current || saving) return;
    setSaving(true);
    setSaveMessage(null);
    soundEngine.playCameraShutter();
    const ok = await saveMakeoverAsPng(
      svgRef.current,
      character.name,
      rating.stars
    );
    setSaving(false);
    setSaveMessage(
      ok ? 'Saved portrait card!' : 'Unable to download on this device.'
    );
    window.setTimeout(() => setSaveMessage(null), 2600);
  };

  return (
    <div className="flex flex-col justify-between h-full w-full px-4 pt-3 pb-4 bg-gradient-to-b from-[#FFF5F8] via-[#FFEBF2] to-[#FCE7F3] overflow-y-auto">
      {/* Top Celebration & Star Rating */}
      <div className="text-center shrink-0 animate-gentle-pop">
        <p className="text-xs font-semibold text-[#8B4D6B] capitalize">
          Level {character.level} · {character.name} · {difficulty} ·{' '}
          {rating.goalsCompleted}/{rating.totalGoals} Goals
        </p>
        <h2 className="font-display text-2xl font-bold text-[#3B172B] mt-0.5 leading-tight">
          {rating.headline}
        </h2>

        {/* Animated 5-Star Row */}
        <div
          className="flex items-center justify-center gap-2 mt-1.5"
          aria-label={`Rated ${rating.stars} out of 5 stars`}
        >
          {[1, 2, 3, 4, 5].map((n) => {
            const filled = n <= rating.stars;
            return (
              <div
                key={n}
                className="animate-star-reveal"
                style={{ animationDelay: `${(n - 1) * 90}ms` }}
              >
                <Star
                  className={`w-6 h-6 ${
                    filled
                      ? 'text-amber-400 fill-amber-400 drop-shadow-[0_2px_6px_rgba(245,158,11,0.35)]'
                      : 'text-[#E7CDDB] fill-[#F5E6EE]'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Points Earned & Balance */}
        <div className="mt-1.5 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#9D174D] tabular-nums">
          <Award className="w-4 h-4 text-amber-500 shrink-0" />
          <span>+{pointsAwardedThisLook} pts earned</span>
          <span aria-hidden="true" className="text-[#C793AC]">·</span>
          <span className="text-[#6B3A54]">
            Total: {totalPoints.toLocaleString()} pts
          </span>
        </div>

        <p className="text-xs text-[#6B3A54] mt-1 max-w-[300px] mx-auto leading-snug">
          {rating.compliment}
        </p>
      </div>

      {/* Reward Unlock Banner */}
      {newlyUnlockedRewards.length > 0 && (
        <div className="mt-2 rounded-2xl bg-white border border-[#F9A8D4] px-3.5 py-2.5 shadow-sm flex items-center gap-2.5 animate-gentle-pop shrink-0">
          <div className="w-9 h-9 rounded-xl bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#9D174D]">
              Reward Unlocked: {newlyUnlockedRewards[0].title}!
            </p>
            <p className="text-[11px] text-[#6B3A54] truncate">
              {newlyUnlockedRewards[0].description}
            </p>
          </div>
        </div>
      )}

      {/* Center Portrait Reveal Card */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center my-2.5">
        <div className="relative h-full max-h-[310px] aspect-[360/440] rounded-[28px] p-1.5 bg-gradient-to-b from-[#FDE68A] via-[#F9A8D4] to-[#EC4899] shadow-[0_18px_40px_-14px_rgba(219,39,119,0.32)]">
          <div className="w-full h-full rounded-[22px] overflow-hidden bg-white">
            <CharacterCanvas
              svgRef={svgRef}
              character={character}
              look={look}
              showBareFace={showBefore}
              className="w-full h-full"
            />
          </div>

          {/* Before / After Toggle */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setShowBefore((v) => !v);
            }}
            className={`absolute top-3.5 right-3.5 min-h-[36px] px-2.5 rounded-xl text-[11px] font-semibold flex items-center gap-1.5 border shadow-sm transition-all cursor-pointer ${
              showBefore
                ? 'bg-[#3B172B] text-white border-[#3B172B]'
                : 'bg-white/95 text-[#6B2D4E] border-[#F3D5E3]'
            }`}
          >
            {showBefore ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Before</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Compare</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Save Feedback */}
      {saveMessage && (
        <div className="text-center text-xs font-semibold text-[#9D174D] mb-2 flex items-center justify-center gap-1.5 animate-gentle-pop">
          <Check className="w-4 h-4" />
          <span>{saveMessage}</span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col gap-2 shrink-0">
        {/* Save Image + Edit Look + Gallery Row */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleSaveImage}
            disabled={saving}
            className="min-h-[46px] rounded-xl bg-white hover:bg-[#FFF9FB] active:scale-[0.98] text-[#9D174D] border border-[#F3C5DA] font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer whitespace-nowrap px-2"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{saving ? 'Saving...' : 'Save PNG'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onEditLook();
            }}
            className="min-h-[46px] rounded-xl bg-white hover:bg-[#FFF9FB] active:scale-[0.98] text-[#5C2542] border border-[#EBD2DE] font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer whitespace-nowrap px-2"
          >
            <Pencil className="w-4 h-4 shrink-0" />
            <span>Edit Look</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onOpenGallery();
            }}
            className="min-h-[46px] rounded-xl bg-white hover:bg-[#FFF9FB] active:scale-[0.98] text-[#6B2D4E] border border-[#EBD2DE] font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer whitespace-nowrap px-2"
          >
            <Images className="w-4 h-4 shrink-0" />
            <span>Gallery</span>
          </button>
        </div>

        {/* Play Again + Optional Next Model */}
        <div className={hasNextCharacter ? 'grid grid-cols-2 gap-2.5' : ''}>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onPlayAgain();
            }}
            className={`w-full min-h-[50px] rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap ${
              hasNextCharacter
                ? 'bg-[#FCE7F3] hover:bg-[#FBCFE8] text-[#9D174D] border border-[#F9A8D4]'
                : 'bg-[#DB2777] hover:bg-[#BE185D] text-white shadow-[0_10px_24px_-6px_rgba(219,39,119,0.45)]'
            }`}
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>Play Again</span>
          </button>

          {hasNextCharacter && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onNextCharacter();
              }}
              className="w-full min-h-[50px] rounded-2xl bg-[#DB2777] hover:bg-[#BE185D] active:scale-[0.98] text-white font-semibold text-sm shadow-[0_10px_24px_-6px_rgba(219,39,119,0.45)] flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Next Model</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
