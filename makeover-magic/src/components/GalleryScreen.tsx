import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  Images,
  Pencil,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { CHARACTERS } from '../data/salonData';
import { GalleryEntry } from '../types/game';
import { saveMakeoverAsPng } from '../utils/exportImage';
import { soundEngine } from '../utils/sound';
import { CharacterCanvas } from './CharacterCanvas';

interface GalleryScreenProps {
  entries: GalleryEntry[];
  onBack: () => void;
  onRestyle: (entry: GalleryEntry) => void;
  onDelete: (id: string) => void;
  onStartNew: () => void;
}

export const GalleryScreen: React.FC<GalleryScreenProps> = ({
  entries,
  onBack,
  onRestyle,
  onDelete,
  onStartNew,
}) => {
  const [selectedEntry, setSelectedEntry] = useState<GalleryEntry | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const modalSvgRef = useRef<SVGSVGElement | null>(null);

  const selectedChar = selectedEntry
    ? CHARACTERS.find((c) => c.id === selectedEntry.characterId) || CHARACTERS[0]
    : null;

  const handleDownload = async () => {
    if (!modalSvgRef.current || !selectedEntry || !selectedChar || saving) return;
    setSaving(true);
    setSaveNotice(null);
    soundEngine.playCameraShutter();
    const ok = await saveMakeoverAsPng(
      modalSvgRef.current,
      selectedChar.name,
      selectedEntry.stars
    );
    setSaving(false);
    setSaveNotice(ok ? 'Saved to downloads!' : 'Unable to export PNG.');
    window.setTimeout(() => setSaveNotice(null), 2400);
  };

  const formatShortDate = (ts: number) => {
    try {
      return new Date(ts).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return '';
    }
  };

  return (
    <div className="relative flex flex-col h-full w-full bg-gradient-to-b from-[#FFF5F8] to-[#FCE7F3]">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2 px-4 pt-3 pb-2 shrink-0 border-b border-[#F5D0E0]/70 bg-white/80 backdrop-blur-sm">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onBack();
          }}
          aria-label="Back"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#6B2D4E] hover:bg-pink-50 active:scale-95 transition-transform cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="text-center min-w-0">
          <h2 className="font-display text-lg font-bold text-[#3B172B] truncate leading-tight">
            Makeover Gallery
          </h2>
          <p className="text-[11px] text-[#8B4D6B] tabular-nums">
            {entries.length} {entries.length === 1 ? 'saved look' : 'saved looks'}
          </p>
        </div>

        <div className="w-[44px] shrink-0" aria-hidden="true" />
      </header>

      {/* Gallery Grid or Empty State */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {entries.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="w-16 h-16 rounded-2xl bg-white border border-[#F3D5E3] shadow-sm flex items-center justify-center text-[#DB2777] mb-3">
              <Images className="w-8 h-8" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#3B172B]">
              Your Portfolio Awaits
            </h3>
            <p className="text-xs text-[#7A3F5D] mt-1.5 max-w-[250px] leading-relaxed">
              Finish any makeover in the salon to save your looks, compare star ratings, and download portrait cards.
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onStartNew();
              }}
              className="mt-5 min-h-[48px] px-6 rounded-2xl bg-[#DB2777] hover:bg-[#BE185D] active:scale-[0.98] text-white font-semibold text-sm flex items-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Style a Model</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-4">
            {entries.map((entry) => {
              const char =
                CHARACTERS.find((c) => c.id === entry.characterId) ||
                CHARACTERS[0];

              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setSelectedEntry(entry);
                    setSaveNotice(null);
                  }}
                  className="rounded-2xl bg-white border border-[#F3D5E3] hover:border-[#F472B6] p-2 text-left shadow-sm transition-all active:scale-[0.98] cursor-pointer flex flex-col"
                >
                  <div className="w-full aspect-[360/440] rounded-xl overflow-hidden bg-[#FFF5F8] border border-[#F8DCE8]">
                    <CharacterCanvas
                      character={char}
                      look={entry.look}
                      className="w-full h-full"
                    />
                  </div>

                  <div className="pt-2 px-0.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display text-sm font-bold text-[#3B172B] truncate">
                        {char.name}
                      </span>
                      <span className="text-[10px] font-medium text-[#8B4D6B] capitalize">
                        {entry.difficulty}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`w-3 h-3 ${
                              n <= entry.stars
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-[#E9D4DF]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-[#8B4D6B] tabular-nums">
                        {formatShortDate(entry.createdAt)}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Inspection Modal */}
      {selectedEntry && selectedChar && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedChar.name} saved makeover`}
          className="absolute inset-0 z-30 bg-[#3B172B]/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[360px] rounded-3xl bg-[#FFF8FA] border-2 border-white shadow-2xl p-4 flex flex-col gap-3 animate-gentle-pop">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[#3B172B] leading-tight">
                  {selectedChar.name}&apos;s Look
                </h3>
                <p className="text-[11px] text-[#8B4D6B] capitalize tabular-nums">
                  {selectedEntry.stars}/5 Stars · {selectedEntry.difficulty} ·{' '}
                  +{selectedEntry.pointsEarned} pts
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setSelectedEntry(null);
                }}
                aria-label="Close preview"
                className="min-h-[40px] min-w-[40px] rounded-full bg-white border border-[#F3D5E3] flex items-center justify-center text-[#6B2D4E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full max-h-[300px] aspect-[360/440] mx-auto rounded-2xl overflow-hidden bg-white border border-[#F3D5E3]">
              <CharacterCanvas
                svgRef={modalSvgRef}
                character={selectedChar}
                look={selectedEntry.look}
                className="w-full h-full"
              />
            </div>

            {saveNotice && (
              <p className="text-xs font-semibold text-[#059669] text-center flex items-center justify-center gap-1">
                <Check className="w-4 h-4" />
                <span>{saveNotice}</span>
              </p>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownload}
                disabled={saving}
                className="min-h-[44px] rounded-xl bg-white border border-[#F3C5DA] text-[#9D174D] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save PNG'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onRestyle(selectedEntry);
                  setSelectedEntry(null);
                }}
                className="min-h-[44px] rounded-xl bg-[#DB2777] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
                <span>Re-style</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playUndo();
                onDelete(selectedEntry.id);
                setSelectedEntry(null);
              }}
              className="min-h-[40px] rounded-xl border border-[#F5D0E0] text-[#9D174D] hover:bg-pink-50 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove from Gallery</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
