import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Crown,
  Droplets,
  Eye,
  EyeOff,
  Gem,
  Heart,
  ListChecks,
  Lock,
  Music,
  RotateCcw,
  Scissors,
  Sparkles,
  Sun,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BLUSH_SHADES,
  BROW_SHADES,
  createInitialLook,
  EARRING_OPTIONS,
  EYELINER_OPTIONS,
  EYESHADOW_SHADES,
  FACE_GEMS_OPTIONS,
  FOUNDATION_SHADES,
  HAIR_COLORS,
  HAIRSTYLES,
  HEADWEAR_OPTIONS,
  HIGHLIGHTER_SHADES,
  LIPSTICK_SHADES,
  MASCARA_OPTIONS,
  NECKLACE_OPTIONS,
} from '../data/salonData';
import {
  ActiveTool,
  CharacterProfile,
  DifficultyLevel,
  MakeupCategory,
  MakeoverLook,
  SparkleBurst,
  StyleCategory,
  ToolMode,
} from '../types/game';
import { soundEngine } from '../utils/sound';
import { CharacterCanvas } from './CharacterCanvas';

interface MakeupRoomProps {
  character: CharacterProfile;
  look: MakeoverLook;
  history: MakeoverLook[];
  difficulty: DifficultyLevel;
  totalStars: number;
  onApplyLook: (nextLook: MakeoverLook, recordHistory?: boolean) => void;
  onUndo: () => void;
  onReset: () => void;
  onBack: () => void;
  onFinish: () => void;
  muted: boolean;
  onToggleMute: () => void;
  musicMuted: boolean;
  onToggleMusic: () => void;
  sparklesEnabled?: boolean;
  showHints?: boolean;
}

const MAKEUP_TOOLS: { id: MakeupCategory; label: string }[] = [
  { id: 'foundation', label: 'Base' },
  { id: 'blush', label: 'Blush' },
  { id: 'highlighter', label: 'Glow' },
  { id: 'eyeshadow', label: 'Shadow' },
  { id: 'eyeliner', label: 'Liner' },
  { id: 'mascara', label: 'Lashes' },
  { id: 'brows', label: 'Brows' },
  { id: 'lipstick', label: 'Lips' },
  { id: 'facegems', label: 'Gems' },
];

const STYLE_TOOLS: { id: StyleCategory; label: string }[] = [
  { id: 'hairstyle', label: 'Hair' },
  { id: 'haircolor', label: 'Dye' },
  { id: 'headwear', label: 'Headwear' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'necklace', label: 'Necklace' },
];

const HARD_MODE_SECONDS = 60;

export const MakeupRoom: React.FC<MakeupRoomProps> = ({
  character,
  look,
  history,
  difficulty,
  totalStars,
  onApplyLook,
  onUndo,
  onReset,
  onBack,
  onFinish,
  muted,
  onToggleMute,
  musicMuted,
  onToggleMusic,
  sparklesEnabled = true,
  showHints = true,
}) => {
  const [toolMode, setToolMode] = useState<ToolMode>('MAKEUP');
  const [activeTool, setActiveTool] = useState<ActiveTool>('lipstick');
  const [comparingBare, setComparingBare] = useState(false);
  const [showGoals, setShowGoals] = useState(false);
  const [lockNotice, setLockNotice] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(HARD_MODE_SECONDS);
  const [sparkles, setSparkles] = useState<SparkleBurst[]>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sparkleCounter = useRef(0);
  const lockTimerRef = useRef<number | null>(null);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useEffect(() => {
    setSecondsLeft(HARD_MODE_SECONDS);
    if (difficulty !== 'hard') return;

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          window.setTimeout(() => onFinishRef.current(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [difficulty, character.id]);

  const showLockedToast = (requiredStars: number, itemName: string) => {
    soundEngine.playUndo();
    setLockNotice(
      `${itemName} unlocks at ${requiredStars}★ (${totalStars}/${requiredStars} earned)`
    );
    if (lockTimerRef.current) {
      window.clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = window.setTimeout(() => {
      setLockNotice(null);
    }, 2400);
  };

  const spawnSparkle = (clientX?: number, clientY?: number, color = '#F472B6') => {
    if (!sparklesEnabled) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x =
      clientX !== undefined
        ? clientX - rect.left
        : rect.width * (0.38 + Math.random() * 0.24);
    const y =
      clientY !== undefined
        ? clientY - rect.top
        : rect.height * (0.35 + Math.random() * 0.25);

    const id = ++sparkleCounter.current;
    setSparkles((prev) => [...prev.slice(-5), { id, x, y, color }]);
    window.setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== id));
    }, 720);
  };

  const playCategorySfx = (category: MakeupCategory) => {
    if (category === 'lipstick') soundEngine.playLipPop();
    else if (
      category === 'eyeliner' ||
      category === 'mascara' ||
      category === 'brows'
    ) {
      soundEngine.playLinerStroke();
    } else if (category === 'facegems' || category === 'highlighter') {
      soundEngine.playGemTwinkle();
    } else {
      soundEngine.playBrushSweep();
    }
  };

  const handleModeSwitch = (mode: ToolMode) => {
    soundEngine.playTap();
    setToolMode(mode);
    if (mode === 'MAKEUP') {
      if (!MAKEUP_TOOLS.some((t) => t.id === activeTool)) {
        setActiveTool('lipstick');
      }
    } else {
      if (!STYLE_TOOLS.some((t) => t.id === activeTool)) {
        setActiveTool('hairstyle');
      }
    }
  };

  const handleSelectMakeupShade = (
    category: MakeupCategory,
    value: string | null,
    unlockStars?: number,
    itemName?: string
  ) => {
    if (value && unlockStars && totalStars < unlockStars) {
      showLockedToast(unlockStars, itemName || 'This shade');
      return;
    }
    if (look[category] === value) return;
    setComparingBare(false);
    const next = { ...look, [category]: value };
    onApplyLook(next, true);
    if (value) {
      playCategorySfx(category);
      const swatchColor =
        category === 'blush'
          ? BLUSH_SHADES.find((s) => s.id === value)?.color
          : category === 'eyeshadow'
            ? EYESHADOW_SHADES.find((s) => s.id === value)?.color
            : category === 'lipstick'
              ? LIPSTICK_SHADES.find((s) => s.id === value)?.color
              : category === 'highlighter'
                ? HIGHLIGHTER_SHADES.find((s) => s.id === value)?.color
                : '#F472B6';
      spawnSparkle(undefined, undefined, swatchColor || '#F472B6');
    } else {
      soundEngine.playUndo();
    }
  };

  const handleSelectStyleOption = (
    category: StyleCategory,
    value: string | null,
    unlockStars?: number,
    itemName?: string
  ) => {
    if (value && unlockStars && totalStars < unlockStars) {
      showLockedToast(unlockStars, itemName || 'This item');
      return;
    }
    if (look[category] === value) return;
    setComparingBare(false);
    const next = { ...look, [category]: value };
    onApplyLook(next, true);
    if (value) {
      soundEngine.playGemTwinkle();
      spawnSparkle(undefined, undefined, '#FBBF24');
    } else {
      soundEngine.playUndo();
    }
  };

  const handleFaceTap = (
    suggestedCategory: MakeupCategory,
    clientX: number,
    clientY: number
  ) => {
    if (comparingBare) {
      setComparingBare(false);
    }

    setToolMode('MAKEUP');
    const targetCategory: MakeupCategory =
      toolMode === 'MAKEUP' &&
      (activeTool === 'eyeliner' ||
        activeTool === 'mascara' ||
        activeTool === 'eyeshadow' ||
        activeTool === 'brows') &&
      (suggestedCategory === 'eyeshadow' ||
        suggestedCategory === 'eyeliner' ||
        suggestedCategory === 'mascara' ||
        suggestedCategory === 'brows')
        ? (activeTool as MakeupCategory)
        : toolMode === 'MAKEUP' &&
            (activeTool === 'highlighter' || activeTool === 'facegems') &&
            suggestedCategory === 'blush'
          ? (activeTool as MakeupCategory)
          : suggestedCategory;

    setActiveTool(targetCategory);

    if (!look[targetCategory]) {
      const defaults: Record<MakeupCategory, string> = {
        foundation: character.defaultFoundation,
        blush: 'petal',
        highlighter: 'champagne-beam',
        eyeshadow: 'rose-quartz',
        eyeliner: 'classic-black',
        mascara: 'doll-black',
        brows: 'brow-espresso',
        lipstick: 'bubblegum',
        facegems: 'pearl-dew',
      };
      const defaultVal = defaults[targetCategory];
      onApplyLook({ ...look, [targetCategory]: defaultVal }, true);
      playCategorySfx(targetCategory);
      spawnSparkle(clientX, clientY, '#EC4899');
    } else {
      soundEngine.playTap();
      spawnSparkle(clientX, clientY, '#F472B6');
    }
  };

  const baseLook = createInitialLook(character);
  const styledCount = [
    look.foundation,
    look.blush,
    look.highlighter,
    look.eyeshadow,
    look.eyeliner,
    look.mascara,
    look.brows,
    look.lipstick,
    look.facegems,
    look.hairstyle !== baseLook.hairstyle || look.haircolor !== baseLook.haircolor
      ? 'hair'
      : null,
    look.headwear || look.earrings || look.necklace ? 'acc' : null,
  ].filter(Boolean).length;

  const goalsCompletedCount = character.goals.filter((g) => g.check(look)).length;

  const isToolApplied = (toolId: ActiveTool): boolean => {
    switch (toolId) {
      case 'hairstyle':
        return look.hairstyle !== baseLook.hairstyle;
      case 'haircolor':
        return look.haircolor !== baseLook.haircolor;
      default:
        return Boolean(look[toolId as keyof MakeoverLook]);
    }
  };

  const renderToolIcon = (toolId: ActiveTool) => {
    switch (toolId) {
      case 'foundation':
        return <Droplets className="w-4 h-4" />;
      case 'blush':
        return <Heart className="w-4 h-4" />;
      case 'highlighter':
        return <Sun className="w-4 h-4" />;
      case 'eyeshadow':
        return <Sparkles className="w-4 h-4" />;
      case 'eyeliner':
        return <Eye className="w-4 h-4" />;
      case 'mascara':
        return (
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 14 Q12 8 20 14" />
            <path d="M7 11 L5 6 M12 10 L12 5 M17 11 L19 6" />
          </svg>
        );
      case 'brows':
        return (
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M4 14 Q11 8 20 12" />
          </svg>
        );
      case 'lipstick':
        return (
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="8" y="12" width="8" height="9" rx="1.5" />
            <path d="M9.5 12 V6 L14.5 3.5 V12" />
          </svg>
        );
      case 'facegems':
        return <Gem className="w-4 h-4" />;
      case 'hairstyle':
        return <Scissors className="w-4 h-4" />;
      case 'haircolor':
        return <Droplets className="w-4 h-4" />;
      case 'headwear':
        return <Crown className="w-4 h-4" />;
      case 'earrings':
        return <Gem className="w-4 h-4" />;
      case 'necklace':
        return (
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M5 7 Q12 17 19 7" />
            <circle cx="12" cy="16" r="2.2" />
          </svg>
        );
    }
  };

  const getActiveIntensityConfig = (): {
    key:
      | 'foundationIntensity'
      | 'blushIntensity'
      | 'highlighterIntensity'
      | 'eyeshadowIntensity'
      | 'lipstickIntensity';
    label: string;
    value: number;
  } | null => {
    if (activeTool === 'foundation' && look.foundation) {
      return {
        key: 'foundationIntensity',
        label: 'Coverage',
        value: look.foundationIntensity,
      };
    }
    if (activeTool === 'blush' && look.blush) {
      return {
        key: 'blushIntensity',
        label: 'Rosiness',
        value: look.blushIntensity,
      };
    }
    if (activeTool === 'highlighter' && look.highlighter) {
      return {
        key: 'highlighterIntensity',
        label: 'Glow',
        value: look.highlighterIntensity,
      };
    }
    if (activeTool === 'eyeshadow' && look.eyeshadow) {
      return {
        key: 'eyeshadowIntensity',
        label: 'Pigment',
        value: look.eyeshadowIntensity,
      };
    }
    if (activeTool === 'lipstick' && look.lipstick) {
      return {
        key: 'lipstickIntensity',
        label: 'Richness',
        value: look.lipstickIntensity,
      };
    }
    return null;
  };

  const intensityConfig = getActiveIntensityConfig();

  const renderPaletteTray = () => {
    // 1. Color swatch tools
    if (
      activeTool === 'foundation' ||
      activeTool === 'blush' ||
      activeTool === 'highlighter' ||
      activeTool === 'eyeshadow' ||
      activeTool === 'brows' ||
      activeTool === 'lipstick' ||
      activeTool === 'haircolor'
    ) {
      const swatches =
        activeTool === 'foundation'
          ? FOUNDATION_SHADES
          : activeTool === 'blush'
            ? BLUSH_SHADES
            : activeTool === 'highlighter'
              ? HIGHLIGHTER_SHADES
              : activeTool === 'eyeshadow'
                ? EYESHADOW_SHADES
                : activeTool === 'brows'
                  ? BROW_SHADES
                  : activeTool === 'lipstick'
                    ? LIPSTICK_SHADES
                    : HAIR_COLORS;

      const isRemovable = activeTool !== 'haircolor';
      const selectedId = look[activeTool];
      const activeSwatch = swatches.find((s) => s.id === selectedId);

      return (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-1 min-h-[20px]">
            <span className="text-xs font-semibold text-[#5C2542]">
              {activeSwatch ? activeSwatch.name : 'Bare / Natural'}
            </span>

            {intensityConfig && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[#8B4D6B]">
                  {intensityConfig.label}
                </span>
                <input
                  type="range"
                  min={0.35}
                  max={1}
                  step={0.05}
                  value={intensityConfig.value}
                  aria-label={intensityConfig.label}
                  onChange={(e) =>
                    onApplyLook(
                      {
                        ...look,
                        [intensityConfig.key]: parseFloat(e.target.value),
                      },
                      false
                    )
                  }
                  className="w-20 accent-[#DB2777] h-1.5 cursor-pointer"
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1 px-0.5">
            {isRemovable && (
              <button
                type="button"
                onClick={() =>
                  handleSelectMakeupShade(activeTool as MakeupCategory, null)
                }
                aria-label={`Remove ${activeTool}`}
                className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                  selectedId === null
                    ? 'border-[#DB2777] bg-pink-50 text-[#DB2777] ring-2 ring-[#DB2777]/30'
                    : 'border-[#E5C6D5] bg-[#FFF8FA] text-[#8B4D6B] hover:border-[#F472B6]'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {swatches.map((sw) => {
              const isSelected = selectedId === sw.id;
              const isLocked = Boolean(
                sw.unlockStars && totalStars < sw.unlockStars
              );
              const bgStyle = sw.secondaryColor
                ? `linear-gradient(135deg, ${sw.secondaryColor} 0%, ${sw.color} 100%)`
                : sw.color;

              return (
                <button
                  key={sw.id}
                  type="button"
                  onClick={() =>
                    activeTool === 'haircolor'
                      ? handleSelectStyleOption(
                          'haircolor',
                          sw.id,
                          sw.unlockStars,
                          sw.name
                        )
                      : handleSelectMakeupShade(
                          activeTool as MakeupCategory,
                          sw.id,
                          sw.unlockStars,
                          sw.name
                        )
                  }
                  aria-label={
                    isLocked
                      ? `${sw.name} (unlocks at ${sw.unlockStars} stars)`
                      : sw.name
                  }
                  title={sw.name}
                  className={`relative shrink-0 w-12 h-12 rounded-full border-2 transition-transform active:scale-95 cursor-pointer flex items-center justify-center ${
                    isSelected
                      ? 'border-white ring-2 ring-[#DB2777] scale-105 shadow-md'
                      : 'border-white shadow-sm hover:scale-105'
                  } ${isLocked ? 'opacity-75' : ''}`}
                  style={{ background: bgStyle }}
                >
                  {isLocked ? (
                    <span className="w-6 h-6 rounded-full bg-black/55 text-white flex items-center justify-center">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                  ) : isSelected ? (
                    <Check
                      className="w-5 h-5 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
                      strokeWidth={3}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // 2. Eyeliner & Mascara option cards
    if (activeTool === 'eyeliner' || activeTool === 'mascara') {
      const options =
        activeTool === 'eyeliner' ? EYELINER_OPTIONS : MASCARA_OPTIONS;
      const selectedId = look[activeTool];

      return (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-1 min-h-[20px]">
            <span className="text-xs font-semibold text-[#5C2542]">
              {options.find((o) => o.id === selectedId)?.name || 'Natural Bare'}
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-0.5">
            <button
              type="button"
              onClick={() => handleSelectMakeupShade(activeTool, null)}
              className={`shrink-0 min-h-[48px] px-3.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                selectedId === null
                  ? 'border-[#DB2777] bg-pink-50 text-[#DB2777]'
                  : 'border-[#EBD2DE] bg-[#FFF9FB] text-[#6B3A54]'
              }`}
            >
              <X className="w-4 h-4" />
              <span>None</span>
            </button>

            {options.map((opt) => {
              const isSelected = selectedId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectMakeupShade(activeTool, opt.id)}
                  className={`shrink-0 min-h-[48px] px-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'border-[#DB2777] bg-[#FDF2F8] text-[#9D174D] ring-1 ring-[#DB2777]'
                      : 'border-[#EBD2DE] bg-white text-[#4A2137] hover:border-[#F472B6]'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-white shadow-sm shrink-0"
                    style={{ backgroundColor: opt.color }}
                  />
                  <span>{opt.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // 3. Hairstyle option cards
    if (activeTool === 'hairstyle') {
      const selectedId = look.hairstyle;
      return (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-1 min-h-[20px]">
            <span className="text-xs font-semibold text-[#5C2542]">
              {HAIRSTYLES.find((h) => h.id === selectedId)?.name}
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-0.5">
            {HAIRSTYLES.map((styleOpt) => {
              const isSelected = selectedId === styleOpt.id;
              const isLocked = Boolean(
                styleOpt.unlockStars && totalStars < styleOpt.unlockStars
              );
              return (
                <button
                  key={styleOpt.id}
                  type="button"
                  onClick={() =>
                    handleSelectStyleOption(
                      'hairstyle',
                      styleOpt.id,
                      styleOpt.unlockStars,
                      styleOpt.name
                    )
                  }
                  className={`shrink-0 min-h-[48px] px-4 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'border-[#DB2777] bg-[#FDF2F8] text-[#9D174D] ring-1 ring-[#DB2777]'
                      : isLocked
                        ? 'border-[#EBD2DE] bg-[#FFF8FB] text-[#8B4D6B]'
                        : 'border-[#EBD2DE] bg-white text-[#4A2137] hover:border-[#F472B6]'
                  }`}
                >
                  {isLocked ? (
                    <Lock className="w-3.5 h-3.5 shrink-0 text-[#B87D9B]" />
                  ) : (
                    <Scissors className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{styleOpt.name}</span>
                  {isLocked && (
                    <span className="text-[10px] font-bold text-[#9D174D] tabular-nums">
                      {styleOpt.unlockStars}★
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // 4. Accessories (facegems, headwear, earrings, necklace)
    const accList =
      activeTool === 'facegems'
        ? FACE_GEMS_OPTIONS
        : activeTool === 'headwear'
          ? HEADWEAR_OPTIONS
          : activeTool === 'earrings'
            ? EARRING_OPTIONS
            : NECKLACE_OPTIONS;
    const accSelected =
      look[activeTool as 'facegems' | 'headwear' | 'earrings' | 'necklace'];
    const isMakeupAcc = activeTool === 'facegems';

    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between px-1 min-h-[20px]">
          <span className="text-xs font-semibold text-[#5C2542]">
            {accList.find((a) => a.id === accSelected)?.name ||
              (isMakeupAcc ? 'Bare Skin' : 'No Accessory')}
          </span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-0.5">
          <button
            type="button"
            onClick={() =>
              isMakeupAcc
                ? handleSelectMakeupShade('facegems', null)
                : handleSelectStyleOption(activeTool as StyleCategory, null)
            }
            className={`shrink-0 min-h-[48px] px-3.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              accSelected === null
                ? 'border-[#DB2777] bg-pink-50 text-[#DB2777]'
                : 'border-[#EBD2DE] bg-[#FFF9FB] text-[#6B3A54]'
            }`}
          >
            <X className="w-4 h-4" />
            <span>None</span>
          </button>

          {accList.map((item) => {
            const isSelected = accSelected === item.id;
            const isLocked = Boolean(
              item.unlockStars && totalStars < item.unlockStars
            );
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  isMakeupAcc
                    ? handleSelectMakeupShade(
                        'facegems',
                        item.id,
                        item.unlockStars,
                        item.name
                      )
                    : handleSelectStyleOption(
                        activeTool as StyleCategory,
                        item.id,
                        item.unlockStars,
                        item.name
                      )
                }
                className={`shrink-0 min-h-[48px] px-3.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all active:scale-95 cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'border-[#DB2777] bg-[#FDF2F8] text-[#9D174D] ring-1 ring-[#DB2777]'
                    : isLocked
                      ? 'border-[#EBD2DE] bg-[#FFF8FB] text-[#8B4D6B]'
                      : 'border-[#EBD2DE] bg-white text-[#4A2137] hover:border-[#F472B6]'
                }`}
              >
                {isLocked ? (
                  <Lock className="w-3.5 h-3.5 shrink-0 text-[#B87D9B]" />
                ) : (
                  <span
                    className="w-4 h-4 rounded-full border border-[#E5C6D5] shrink-0"
                    style={{ backgroundColor: item.previewColor }}
                  />
                )}
                <span>{item.name}</span>
                {isLocked && (
                  <span className="text-[10px] font-bold text-[#9D174D] tabular-nums">
                    {item.unlockStars}★
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const activeCategoryTabs =
    toolMode === 'MAKEUP' ? MAKEUP_TOOLS : STYLE_TOOLS;

  return (
    <div className="flex flex-col h-full w-full bg-gradient-to-b from-[#FFF5F8] to-[#FCE7F3] overflow-hidden">
      {/* Top Compact Studio Bar */}
      <header className="flex items-center justify-between gap-1.5 px-2.5 py-2 shrink-0 bg-white/85 backdrop-blur-sm border-b border-[#F3D5E3] z-20">
        <div className="flex items-center gap-1 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to models"
            className="min-h-[44px] min-w-[40px] flex items-center justify-center rounded-full text-[#6B2D4E] hover:bg-pink-50 active:scale-95 transition-transform cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h2 className="font-display text-base font-bold text-[#3B172B] truncate leading-tight">
              {character.name}
            </h2>
            <div className="flex items-center gap-1 text-[11px] text-[#8B4D6B] leading-tight tabular-nums">
              <span>Lv {character.level}</span>
              <span aria-hidden="true">·</span>
              <span>{styledCount}/11</span>
              {difficulty === 'hard' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`inline-flex items-center gap-0.5 font-bold ${
                      secondsLeft <= 12 ? 'text-[#DC2626]' : 'text-[#9D174D]'
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    {secondsLeft}s
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onUndo();
            }}
            disabled={history.length === 0}
            aria-label="Undo last change"
            title="Undo"
            className="min-h-[42px] min-w-[38px] flex items-center justify-center rounded-full text-[#6B2D4E] hover:bg-pink-50 disabled:opacity-35 disabled:pointer-events-none active:scale-95 transition-all cursor-pointer"
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playUndo();
              onReset();
            }}
            aria-label="Reset makeover"
            title="Reset"
            className="min-h-[42px] min-w-[38px] flex items-center justify-center rounded-full text-[#6B2D4E] hover:bg-pink-50 active:scale-95 transition-transform cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicMuted ? 'Turn music on' : 'Turn music off'}
            title={musicMuted ? 'Music Off' : 'Music On'}
            className={`min-h-[42px] min-w-[38px] flex items-center justify-center rounded-full hover:bg-pink-50 active:scale-95 transition-transform cursor-pointer ${
              musicMuted ? 'text-[#B87D9B]' : 'text-[#DB2777]'
            }`}
          >
            <Music className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            title={muted ? 'SFX Off' : 'SFX On'}
            className={`min-h-[42px] min-w-[38px] flex items-center justify-center rounded-full hover:bg-pink-50 active:scale-95 transition-transform cursor-pointer ${
              muted ? 'text-[#B87D9B]' : 'text-[#6B2D4E]'
            }`}
          >
            {muted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onFinish}
            className="min-h-[40px] px-3 rounded-xl bg-[#DB2777] hover:bg-[#BE185D] active:scale-95 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer whitespace-nowrap ml-1"
          >
            Finish
          </button>
        </div>
      </header>

      {/* Center Interactive Character Mirror Stage */}
      <div
        ref={stageRef}
        className="relative flex-1 min-h-0 flex items-center justify-center px-3 py-2 overflow-hidden"
      >
        {/* Mirror Container */}
        <div className="relative h-full max-h-full aspect-[360/440] max-w-full rounded-[28px] bg-white border-2 border-[#F8DCE8] shadow-[0_12px_36px_-14px_rgba(219,39,119,0.2)] overflow-hidden">
          <CharacterCanvas
            character={character}
            look={look}
            activeTool={activeTool}
            showBareFace={comparingBare}
            interactive={true}
            onFaceTap={handleFaceTap}
            className="w-full h-full"
          />

          {/* Top Left Goals Toggle */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setShowGoals((v) => !v);
            }}
            aria-label="Toggle character style goals"
            className={`absolute top-2.5 left-2.5 min-h-[36px] px-2.5 rounded-xl text-[11px] font-semibold flex items-center gap-1.5 border transition-all cursor-pointer shadow-sm tabular-nums ${
              showGoals
                ? 'bg-[#DB2777] text-white border-[#DB2777]'
                : 'bg-white/90 text-[#6B2D4E] border-[#F3D5E3] hover:bg-white'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            <span>
              Goals {goalsCompletedCount}/{character.goals.length}
            </span>
          </button>

          {/* Before / After Compare Toggle */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setComparingBare((v) => !v);
            }}
            aria-label={comparingBare ? 'Show styled look' : 'Compare bare face'}
            className={`absolute top-2.5 right-2.5 min-h-[36px] px-2.5 rounded-xl text-[11px] font-semibold flex items-center gap-1.5 border transition-all cursor-pointer shadow-sm ${
              comparingBare
                ? 'bg-[#3B172B] text-white border-[#3B172B]'
                : 'bg-white/90 text-[#6B2D4E] border-[#F3D5E3] hover:bg-white'
            }`}
          >
            {comparingBare ? (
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

          {/* Expandable Goals Checklist Overlay */}
          {showGoals && (
            <div className="absolute top-13 left-2.5 right-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#F3D5E3] p-3 shadow-lg z-20 animate-gentle-pop">
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-xs font-bold text-[#3B172B]">
                  {character.name}&apos;s Style Goals ({difficulty})
                </p>
                <button
                  type="button"
                  onClick={() => setShowGoals(false)}
                  aria-label="Close goals"
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[#8B4D6B] hover:bg-pink-50 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex flex-col gap-1.5">
                {character.goals.map((g) => {
                  const done = g.check(look);
                  return (
                    <div
                      key={g.id}
                      className={`flex items-center gap-2 text-xs ${
                        done ? 'text-[#059669] font-semibold' : 'text-[#6B3A54]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[#10B981]" />
                      ) : (
                        <Circle className="w-4 h-4 shrink-0 text-[#D8B4C6]" />
                      )}
                      <span>{g.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Locked item toast */}
          {lockNotice && (
            <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 text-center bg-[#3B172B]/90 text-white px-3 py-1.5 rounded-xl text-[11px] font-semibold shadow-md animate-gentle-pop">
              {lockNotice}
            </div>
          )}

          {/* Subtle prompt on fresh face */}
          {showHints && !lockNotice && styledCount === 0 && !comparingBare && (
            <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/90 backdrop-blur-sm border border-[#F5D0E0] px-3 py-1 rounded-xl text-[11px] font-medium text-[#7A3F5D] shadow-sm">
              Tap a shade or touch {character.name}&apos;s face
            </div>
          )}
        </div>

        {/* Floating Touch Sparkle Bursts */}
        {sparkles.map((sp) => (
          <div
            key={sp.id}
            className="pointer-events-none absolute animate-sparkle z-30"
            style={{ left: sp.x, top: sp.y }}
          >
            <Sparkles
              className="w-7 h-7 drop-shadow"
              style={{ color: sp.color }}
            />
          </div>
        ))}
      </div>

      {/* Bottom Thumb-Friendly Toolbar Dock */}
      <section
        aria-label="Makeup and Styling Toolbar"
        className="shrink-0 bg-white border-t border-[#F3D5E3] rounded-t-3xl px-3.5 pt-2.5 pb-3.5 shadow-[0_-8px_28px_-12px_rgba(219,39,119,0.16)] z-20"
      >
        {/* Mode Switcher: Makeup vs Hair & Accessories */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-[#FDF2F8] rounded-xl mb-2">
          <button
            type="button"
            onClick={() => handleModeSwitch('MAKEUP')}
            className={`min-h-[38px] rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              toolMode === 'MAKEUP'
                ? 'bg-white text-[#DB2777] shadow-sm'
                : 'text-[#7A3F5D] hover:text-[#3B172B]'
            }`}
          >
            Makeup
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch('STYLE')}
            className={`min-h-[38px] rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              toolMode === 'STYLE'
                ? 'bg-white text-[#DB2777] shadow-sm'
                : 'text-[#7A3F5D] hover:text-[#3B172B]'
            }`}
          >
            Hair &amp; Accessories
          </button>
        </div>

        {/* Category Icon Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 border-b border-[#F8E5EE]">
          {activeCategoryTabs.map((tab) => {
            const isActive = activeTool === tab.id;
            const applied = isToolApplied(tab.id);

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setActiveTool(tab.id);
                }}
                className={`relative shrink-0 min-h-[44px] min-w-[54px] flex-1 px-2 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FDF2F8] text-[#DB2777] border border-[#F9A8D4]'
                    : 'bg-transparent text-[#6B3A54] hover:bg-[#FFF7FA] border border-transparent'
                }`}
              >
                <div className="relative">
                  {renderToolIcon(tab.id)}
                  {applied && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-[#DB2777]"
                    />
                  )}
                </div>
                <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Tool Swatches / Controls */}
        <div className="pt-2">{renderPaletteTray()}</div>
      </section>
    </div>
  );
};
