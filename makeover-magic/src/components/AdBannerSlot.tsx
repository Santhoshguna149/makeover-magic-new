import React, { useEffect, useState } from 'react';
import { Award, Pause, Play, Sparkles, X } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface AdBannerSlotProps {
  onRewardPoints: (points: number) => void;
}

interface AdCampaign {
  id: string;
  brand: string;
  tagline: string;
  cta: string;
  accentFrom: string;
  accentTo: string;
}

const AD_CAMPAIGNS: AdCampaign[] = [
  {
    id: 'velvet-rose',
    brand: 'Velvet Rose Beauty',
    tagline: 'Pastel lip glosses & shimmer palettes for every skin tone.',
    cta: 'Play Ad',
    accentFrom: '#FCE7F3',
    accentTo: '#FBCFE8',
  },
  {
    id: 'silk-studio',
    brand: 'Silk & Shine Salon',
    tagline: 'Effortless waves, curls, and luminous hair care.',
    cta: 'Play Ad',
    accentFrom: '#FEF3C7',
    accentTo: '#FDE68A',
  },
  {
    id: 'pearl-atelier',
    brand: 'Pearl Crown Atelier',
    tagline: 'Delicate hairpins, tiaras, and timeless accessories.',
    cta: 'Play Ad',
    accentFrom: '#EDE9FE',
    accentTo: '#DDD6FE',
  },
];

const AD_DURATION_SECONDS = 5;
const AD_REWARD_POINTS = 50;

export const AdBannerSlot: React.FC<AdBannerSlotProps> = ({
  onRewardPoints,
}) => {
  const [campaignIdx, setCampaignIdx] = useState(0);
  const [isAdOpen, setIsAdOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(AD_DURATION_SECONDS);
  const [rewardClaimed, setRewardClaimed] = useState(false);

  const campaign = AD_CAMPAIGNS[campaignIdx % AD_CAMPAIGNS.length];

  useEffect(() => {
    if (!isAdOpen || !isPlaying || secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isAdOpen, isPlaying, secondsLeft]);

  const handleOpenAd = () => {
    soundEngine.playTap();
    setSecondsLeft(AD_DURATION_SECONDS);
    setIsPlaying(true);
    setRewardClaimed(false);
    setIsAdOpen(true);
  };

  const handleClaimAndClose = () => {
    if (!rewardClaimed && secondsLeft === 0) {
      soundEngine.playFanfare();
      onRewardPoints(AD_REWARD_POINTS);
      setRewardClaimed(true);
    } else {
      soundEngine.playTap();
    }
    setIsAdOpen(false);
    setCampaignIdx((prev) => (prev + 1) % AD_CAMPAIGNS.length);
  };

  const handleCloseEarly = () => {
    soundEngine.playUndo();
    setIsAdOpen(false);
    setCampaignIdx((prev) => (prev + 1) % AD_CAMPAIGNS.length);
  };

  const progressPct =
    ((AD_DURATION_SECONDS - secondsLeft) / AD_DURATION_SECONDS) * 100;

  return (
    <>
      {/* Dedicated Bottom Ad Slot (54px height, non-overlapping flex footer) */}
      <aside
        aria-label="Sponsored advertisement"
        data-ad-slot="bottom-banner"
        className="shrink-0 h-[54px] w-full bg-white border-t border-[#F3D5E3] px-3 flex items-center justify-between gap-2.5 z-30"
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4D6B] border border-[#EBD2DE] rounded px-1.5 py-0.5 shrink-0">
            Ad
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#3B172B] truncate leading-tight">
              {campaign.brand}
            </p>
            <p className="text-[11px] text-[#7A3F5D] truncate leading-tight">
              Watch ad to earn +{AD_REWARD_POINTS} pts
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenAd}
          className="shrink-0 min-h-[38px] px-3 rounded-xl bg-[#3B172B] hover:bg-[#52213C] active:scale-95 text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{campaign.cta}</span>
        </button>
      </aside>

      {/* Interactive Rewarded Ad Player Overlay */}
      {isAdOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sponsored video advertisement"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
        >
          <div className="w-full max-w-[390px] rounded-3xl bg-white border-2 border-[#F5D0E0] shadow-2xl overflow-hidden animate-gentle-pop">
            {/* Ad Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#F8E5EE]">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4D6B] border border-[#EBD2DE] rounded px-1.5 py-0.5">
                  Sponsored Ad
                </span>
                <span className="text-xs font-medium text-[#6B3A54] tabular-nums">
                  {secondsLeft > 0
                    ? `Reward in ${secondsLeft}s`
                    : 'Reward ready'}
                </span>
              </div>

              <button
                type="button"
                onClick={
                  secondsLeft === 0 ? handleClaimAndClose : handleCloseEarly
                }
                aria-label="Close ad"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full text-[#6B3A54] hover:bg-pink-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-[#FCE7F3] overflow-hidden">
              <div
                className="h-full bg-[#DB2777] transition-all duration-700 ease-linear"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Ad Creative Stage */}
            <div
              className="px-6 py-8 text-center flex flex-col items-center gap-3"
              style={{
                background: `linear-gradient(160deg, ${campaign.accentFrom} 0%, ${campaign.accentTo} 100%)`,
              }}
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-[#DB2777]">
                {secondsLeft === 0 ? (
                  <Award className="w-7 h-7 text-amber-500" />
                ) : (
                  <Sparkles className="w-7 h-7" />
                )}
              </div>

              <h3 className="font-display text-2xl font-bold text-[#3B172B]">
                {campaign.brand}
              </h3>

              <p className="text-sm text-[#5C2542] max-w-[260px] leading-snug">
                {campaign.tagline}
              </p>

              {secondsLeft > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setIsPlaying((p) => !p);
                  }}
                  className="mt-1 min-h-[40px] px-4 rounded-xl bg-white/90 text-[#3B172B] text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause Ad</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Resume Ad</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Bottom Claim / Skip Action */}
            <div className="p-4 bg-white flex flex-col gap-2">
              {secondsLeft === 0 ? (
                <button
                  type="button"
                  onClick={handleClaimAndClose}
                  className="w-full min-h-[48px] rounded-2xl bg-[#DB2777] hover:bg-[#BE185D] active:scale-[0.98] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>Collect +{AD_REWARD_POINTS} Salon Points</span>
                </button>
              ) : (
                <p className="text-center text-xs text-[#7A3F5D] py-2">
                  Finish watching to unlock +{AD_REWARD_POINTS} bonus points.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
