import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  ChevronRight,
  Info,
  Music,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHARACTERS } from '../data/salonData';
import {
  AppSettings,
  SavedStarsMap,
  UserAccountProfile,
} from '../types/game';
import { getSalonRank } from '../utils/rating';
import { soundEngine } from '../utils/sound';

type AccountSection = 'MENU' | 'PERSONAL_INFO' | 'SETTINGS' | 'OTHERS';

interface AccountScreenProps {
  profile: UserAccountProfile;
  settings: AppSettings;
  muted: boolean;
  musicMuted: boolean;
  totalPoints: number;
  savedStars: SavedStarsMap;
  galleryCount: number;
  onBack: () => void;
  onSaveProfile: (profile: UserAccountProfile) => void;
  onUpdateSettings: (settings: AppSettings) => void;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onResetProgress: () => void;
}

const AVATAR_COLORS = [
  { id: 'berry', label: 'Berry Rose', hex: '#DB2777' },
  { id: 'blush', label: 'Petal Pink', hex: '#EC4899' },
  { id: 'lavender', label: 'Lilac Mist', hex: '#9333EA' },
  { id: 'gold', label: 'Warm Amber', hex: '#D97706' },
  { id: 'emerald', label: 'Mint Jade', hex: '#059669' },
];

const RANK_TIERS = [
  { title: 'Apprentice Stylist', minPoints: 0 },
  { title: 'Rising Artist', minPoints: 250 },
  { title: 'Glam Director', minPoints: 600 },
  { title: 'Salon Icon', minPoints: 1200 },
];

export const AccountScreen: React.FC<AccountScreenProps> = ({
  profile,
  settings,
  muted,
  musicMuted,
  totalPoints,
  savedStars,
  galleryCount,
  onBack,
  onSaveProfile,
  onUpdateSettings,
  onToggleMute,
  onToggleMusic,
  onResetProgress,
}) => {
  const [section, setSection] = useState<AccountSection>('MENU');
  const [draftProfile, setDraftProfile] = useState<UserAccountProfile>(profile);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalStars = Object.values(savedStars).reduce((a, b) => a + b, 0);
  const maxStars = CHARACTERS.length * 5;
  const currentRank = getSalonRank(totalPoints);

  const initials = (profile.displayName.trim() || 'MM')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  const handleHeaderBack = () => {
    soundEngine.playTap();
    if (section !== 'MENU') {
      setSection('MENU');
      setConfirmReset(false);
      setSavedBanner(null);
    } else {
      onBack();
    }
  };

  const handleSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: UserAccountProfile = {
      displayName: draftProfile.displayName.trim() || 'Salon Stylist',
      email: draftProfile.email.trim(),
      favoriteStyle: draftProfile.favoriteStyle.trim(),
      avatarColor: draftProfile.avatarColor || '#DB2777',
    };
    setDraftProfile(cleaned);
    onSaveProfile(cleaned);
    soundEngine.playSparkle();
    setSavedBanner('Personal info saved!');
    window.setTimeout(() => setSavedBanner(null), 2400);
  };

  const headerTitle =
    section === 'PERSONAL_INFO'
      ? 'User Personal Info'
      : section === 'SETTINGS'
        ? 'Settings'
        : section === 'OTHERS'
          ? 'Others'
          : 'My Account';

  return (
    <div className="flex flex-col h-full w-full bg-gradient-to-b from-[#FFF5F8] to-[#FCE7F3]">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2 px-4 pt-3 pb-2 shrink-0 border-b border-[#F5D0E0]/70 bg-white/80 backdrop-blur-sm">
        <button
          type="button"
          onClick={handleHeaderBack}
          aria-label={section === 'MENU' ? 'Back' : 'Back to account menu'}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#6B2D4E] hover:bg-pink-50 active:scale-95 transition-transform cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <h2 className="font-display text-lg font-bold text-[#3B172B] truncate">
          {headerTitle}
        </h2>

        <div className="w-[44px] shrink-0" aria-hidden="true" />
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
        {section === 'MENU' && (
          <>
            {/* Profile Summary Card */}
            <div className="rounded-2xl bg-white border border-[#F3D5E3] p-4 shadow-sm flex items-center gap-3.5">
              <div
                className="w-14 h-14 rounded-2xl text-white font-display text-xl font-bold flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: profile.avatarColor || '#DB2777' }}
              >
                {initials}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-bold text-[#3B172B] truncate leading-tight">
                  {profile.displayName}
                </h3>
                <p className="text-xs text-[#7A3F5D] truncate mt-0.5">
                  {profile.email || profile.favoriteStyle || 'Local Salon Profile'}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1.5 text-xs font-medium text-[#6B2D4E] tabular-nums">
                  <span>{totalPoints.toLocaleString()} pts</span>
                  <span aria-hidden="true" className="text-[#C793AC]">·</span>
                  <span>{currentRank}</span>
                  <span aria-hidden="true" className="text-[#C793AC]">·</span>
                  <span>
                    {totalStars}/{maxStars} Stars
                  </span>
                </div>
              </div>
            </div>

            {/* Menu List: User Personal Info, Settings, Others */}
            <nav
              aria-label="Account sections"
              className="rounded-2xl bg-white border border-[#F3D5E3] shadow-sm divide-y divide-[#F8E5EE] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setDraftProfile(profile);
                  setSavedBanner(null);
                  setSection('PERSONAL_INFO');
                }}
                className="w-full min-h-[64px] px-4 py-3 flex items-center gap-3.5 text-left hover:bg-[#FFF8FB] active:bg-pink-50/70 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#3B172B]">
                    User Personal Info
                  </p>
                  <p className="text-xs text-[#7A3F5D] truncate">
                    Name, email, favorite style, and avatar color
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#B87D9B] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setConfirmReset(false);
                  setSavedBanner(null);
                  setSection('SETTINGS');
                }}
                className="w-full min-h-[64px] px-4 py-3 flex items-center gap-3.5 text-left hover:bg-[#FFF8FB] active:bg-pink-50/70 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
                  <Settings className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#3B172B]">
                    Settings
                  </p>
                  <p className="text-xs text-[#7A3F5D] truncate">
                    Background music, sound effects, sparkles, and reset
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#B87D9B] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setSection('OTHERS');
                }}
                className="w-full min-h-[64px] px-4 py-3 flex items-center gap-3.5 text-left hover:bg-[#FFF8FB] active:bg-pink-50/70 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
                  <Info className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#3B172B]">
                    Others
                  </p>
                  <p className="text-xs text-[#7A3F5D] truncate">
                    Salon ranks, how to play, and local privacy
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#B87D9B] shrink-0" />
              </button>
            </nav>
          </>
        )}

        {section === 'PERSONAL_INFO' && (
          <form
            onSubmit={handleSaveInfo}
            className="rounded-2xl bg-white border border-[#F3D5E3] p-4 shadow-sm flex flex-col gap-4"
          >
            <div>
              <label
                htmlFor="account-display-name"
                className="block text-xs font-semibold text-[#5C2542] mb-1.5"
              >
                Display Name
              </label>
              <input
                id="account-display-name"
                type="text"
                maxLength={32}
                value={draftProfile.displayName}
                onChange={(e) =>
                  setDraftProfile((prev) => ({
                    ...prev,
                    displayName: e.target.value,
                  }))
                }
                placeholder="Enter your stylist name"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#EBD2DE] bg-[#FFF9FB] text-sm text-[#3B172B] focus:outline-none focus:ring-2 focus:ring-[#DB2777]/40 focus:border-[#DB2777]"
              />
            </div>

            <div>
              <label
                htmlFor="account-email"
                className="block text-xs font-semibold text-[#5C2542] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="account-email"
                type="email"
                maxLength={64}
                value={draftProfile.email}
                onChange={(e) =>
                  setDraftProfile((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#EBD2DE] bg-[#FFF9FB] text-sm text-[#3B172B] focus:outline-none focus:ring-2 focus:ring-[#DB2777]/40 focus:border-[#DB2777]"
              />
            </div>

            <div>
              <label
                htmlFor="account-fav-style"
                className="block text-xs font-semibold text-[#5C2542] mb-1.5"
              >
                Favorite Makeover Style
              </label>
              <input
                id="account-fav-style"
                type="text"
                maxLength={60}
                value={draftProfile.favoriteStyle}
                onChange={(e) =>
                  setDraftProfile((prev) => ({
                    ...prev,
                    favoriteStyle: e.target.value,
                  }))
                }
                placeholder="e.g. Pastel glam, glossy lips, dreamy waves"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#EBD2DE] bg-[#FFF9FB] text-sm text-[#3B172B] focus:outline-none focus:ring-2 focus:ring-[#DB2777]/40 focus:border-[#DB2777]"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#5C2542] mb-2">
                Avatar Theme Color
              </span>
              <div className="flex items-center gap-3">
                {AVATAR_COLORS.map((c) => {
                  const selected = draftProfile.avatarColor === c.hex;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playTap();
                        setDraftProfile((prev) => ({
                          ...prev,
                          avatarColor: c.hex,
                        }));
                      }}
                      aria-label={c.label}
                      className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition-transform cursor-pointer ${
                        selected
                          ? 'border-white ring-2 ring-[#DB2777] scale-105'
                          : 'border-white shadow-sm'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {selected && (
                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {savedBanner && (
              <p className="text-xs font-semibold text-[#059669] flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                <span>{savedBanner}</span>
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[#DB2777] hover:bg-[#BE185D] active:scale-[0.98] text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
            >
              Save Personal Info
            </button>
          </form>
        )}

        {section === 'SETTINGS' && (
          <div className="flex flex-col gap-3.5">
            <div className="rounded-2xl bg-white border border-[#F3D5E3] shadow-sm divide-y divide-[#F8E5EE]">
              {/* Background Music Toggle */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
                    <Music className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#3B172B]">
                      Background Music
                    </p>
                    <p className="text-xs text-[#7A3F5D]">
                      Play gentle salon lounge melodies
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={!musicMuted}
                  aria-label="Toggle background music"
                  onClick={onToggleMusic}
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                    !musicMuted ? 'bg-[#DB2777]' : 'bg-[#E5C6D5]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      !musicMuted ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Sound Effects Toggle */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
                    {muted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#3B172B]">
                      Sound Effects
                    </p>
                    <p className="text-xs text-[#7A3F5D]">
                      Play chimes on makeup taps and reveals
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={!muted}
                  aria-label="Toggle sound effects"
                  onClick={onToggleMute}
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                    !muted ? 'bg-[#DB2777]' : 'bg-[#E5C6D5]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      !muted ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Touch Sparkles Toggle */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#3B172B]">
                      Touch Sparkle Effects
                    </p>
                    <p className="text-xs text-[#7A3F5D]">
                      Show sparkles when applying makeup
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.sparklesEnabled}
                  aria-label="Toggle touch sparkle effects"
                  onClick={() => {
                    soundEngine.playTap();
                    onUpdateSettings({
                      ...settings,
                      sparklesEnabled: !settings.sparklesEnabled,
                    });
                  }}
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                    settings.sparklesEnabled ? 'bg-[#DB2777]' : 'bg-[#E5C6D5]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      settings.sparklesEnabled
                        ? 'translate-x-5'
                        : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Hints Toggle */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#3B172B]">
                      Salon Tips &amp; Hints
                    </p>
                    <p className="text-xs text-[#7A3F5D]">
                      Show face touch prompts in makeup room
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.showHints}
                  aria-label="Toggle salon tips and hints"
                  onClick={() => {
                    soundEngine.playTap();
                    onUpdateSettings({
                      ...settings,
                      showHints: !settings.showHints,
                    });
                  }}
                  className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                    settings.showHints ? 'bg-[#DB2777]' : 'bg-[#E5C6D5]'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      settings.showHints ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Reset Game Progress Card */}
            <div className="rounded-2xl bg-white border border-[#F3D5E3] p-4 shadow-sm">
              <p className="text-sm font-semibold text-[#3B172B]">
                Game Progress
              </p>
              <p className="text-xs text-[#7A3F5D] mt-0.5 mb-3 tabular-nums">
                Clear saved star ratings, Salon Points, and {galleryCount} saved gallery{' '}
                {galleryCount === 1 ? 'look' : 'looks'} on this device.
              </p>

              {savedBanner && (
                <p className="text-xs font-semibold text-[#059669] mb-2.5 flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>{savedBanner}</span>
                </p>
              )}

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setConfirmReset(true);
                  }}
                  className="w-full min-h-[44px] rounded-xl border border-[#F3C5DA] bg-[#FFF8FA] hover:bg-pink-50 text-[#9D174D] text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Stars, Points &amp; Gallery</span>
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setConfirmReset(false);
                    }}
                    className="min-h-[44px] rounded-xl border border-[#EBD2DE] bg-white text-[#5C2542] text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playUndo();
                      onResetProgress();
                      setConfirmReset(false);
                      setSavedBanner('Progress & gallery reset.');
                      window.setTimeout(() => setSavedBanner(null), 2400);
                    }}
                    className="min-h-[44px] rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {section === 'OTHERS' && (
          <div className="flex flex-col gap-3.5">
            {/* Salon Rank Milestones */}
            <div className="rounded-2xl bg-white border border-[#F3D5E3] p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2.5">
                <Award className="w-4 h-4 text-amber-500" />
                <h3 className="text-sm font-semibold text-[#3B172B]">
                  Salon Rank Milestones
                </h3>
              </div>
              <div className="divide-y divide-[#F8E5EE]">
                {RANK_TIERS.map((tier) => {
                  const unlocked = totalPoints >= tier.minPoints;
                  const isCurrent = currentRank === tier.title;
                  return (
                    <div
                      key={tier.title}
                      className="py-2.5 flex items-center justify-between text-xs"
                    >
                      <span
                        className={
                          isCurrent
                            ? 'font-bold text-[#DB2777]'
                            : unlocked
                              ? 'font-semibold text-[#3B172B]'
                              : 'text-[#8B4D6B]'
                        }
                      >
                        {tier.title}
                        {isCurrent ? ' (Current)' : ''}
                      </span>
                      <span className="tabular-nums text-[#7A3F5D]">
                        {tier.minPoints.toLocaleString()} pts
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* How to Play */}
            <div className="rounded-2xl bg-white border border-[#F3D5E3] p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-[#DB2777]" />
                <h3 className="text-sm font-semibold text-[#3B172B]">
                  How to Play
                </h3>
              </div>
              <ol className="text-xs text-[#6B3A54] space-y-1.5 list-decimal list-inside leading-relaxed">
                <li>
                  Pick a difficulty (Easy, Medium, or 60s Hard) and choose any of
                  the {CHARACTERS.length} models.
                </li>
                <li>
                  Tap color swatches or touch the face directly to apply
                  foundation, blush, glow, shadow, liner, lashes, brows, lips,
                  and gems.
                </li>
                <li>
                  Style hair and jewelry, finish to earn stars, unlock reward
                  kits, and view saved looks in your Gallery.
                </li>
              </ol>
            </div>

            {/* Local Storage & Offline Privacy */}
            <div className="rounded-2xl bg-white border border-[#F3D5E3] p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-1.5">
                <ShieldCheck className="w-4 h-4 text-[#059669]" />
                <h3 className="text-sm font-semibold text-[#3B172B]">
                  Privacy &amp; Offline Play
                </h3>
              </div>
              <p className="text-xs text-[#6B3A54] leading-relaxed">
                Your personal info, settings, star ratings, Salon Points, and
                gallery looks are stored locally on this device so Makeover
                Magic works smoothly offline.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
