import { useEffect, useState } from 'react';
import { AccountScreen } from './components/AccountScreen';
import { AdBannerSlot } from './components/AdBannerSlot';
import { CharacterSelectScreen } from './components/CharacterSelectScreen';
import { FinalMakeoverScreen } from './components/FinalMakeoverScreen';
import { GalleryScreen } from './components/GalleryScreen';
import { MakeupRoom } from './components/MakeupRoom';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CHARACTERS, createInitialLook } from './data/salonData';
import {
  AppSettings,
  CharacterProfile,
  DifficultyLevel,
  GalleryEntry,
  GameScreen,
  MakeoverLook,
  SalonReward,
  SavedStarsMap,
  UserAccountProfile,
} from './types/game';
import { evaluateMakeover, getNewlyUnlockedRewards } from './utils/rating';
import { soundEngine } from './utils/sound';

const STARS_STORAGE_KEY = 'makeover-magic-stars-v1';
const POINTS_STORAGE_KEY = 'makeover-magic-points-v1';
const MUTE_STORAGE_KEY = 'makeover-magic-muted-v1';
const MUSIC_MUTE_STORAGE_KEY = 'makeover-magic-music-muted-v1';
const DIFFICULTY_STORAGE_KEY = 'makeover-magic-difficulty-v1';
const GALLERY_STORAGE_KEY = 'makeover-magic-gallery-v1';
const PROFILE_STORAGE_KEY = 'makeover-magic-profile-v1';
const SETTINGS_STORAGE_KEY = 'makeover-magic-settings-v1';

const DEFAULT_PROFILE: UserAccountProfile = {
  displayName: 'Salon Stylist',
  email: '',
  favoriteStyle: 'Pastel glam & glossy lips',
  avatarColor: '#DB2777',
};

const DEFAULT_SETTINGS: AppSettings = {
  sparklesEnabled: true,
  showHints: true,
};

function loadSavedStars(): SavedStarsMap {
  try {
    const raw = localStorage.getItem(STARS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as SavedStarsMap;
  } catch {
    return {};
  }
}

function loadSavedPoints(): number {
  try {
    const raw = localStorage.getItem(POINTS_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function loadMutedState(): boolean {
  try {
    return localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function loadMusicMutedState(): boolean {
  try {
    return localStorage.getItem(MUSIC_MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function loadSavedDifficulty(): DifficultyLevel {
  try {
    const raw = localStorage.getItem(DIFFICULTY_STORAGE_KEY);
    if (raw === 'easy' || raw === 'medium' || raw === 'hard') return raw;
    return 'easy';
  } catch {
    return 'easy';
  }
}

function loadSavedGallery(): GalleryEntry[] {
  try {
    const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GalleryEntry[]) : [];
  } catch {
    return [];
  }
}

function loadSavedProfile(): UserAccountProfile {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    return {
      ...DEFAULT_PROFILE,
      ...(JSON.parse(raw) as Partial<UserAccountProfile>),
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadSavedSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return {
      ...DEFAULT_SETTINGS,
      ...(JSON.parse(raw) as Partial<AppSettings>),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('WELCOME');
  const [accountReturnScreen, setAccountReturnScreen] =
    useState<GameScreen>('WELCOME');
  const [galleryReturnScreen, setGalleryReturnScreen] =
    useState<GameScreen>('WELCOME');
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterProfile>(
    CHARACTERS[0]
  );
  const [look, setLook] = useState<MakeoverLook>(() =>
    createInitialLook(CHARACTERS[0])
  );
  const [history, setHistory] = useState<MakeoverLook[]>([]);
  const [savedStars, setSavedStars] = useState<SavedStarsMap>(loadSavedStars);
  const [totalPoints, setTotalPoints] = useState<number>(loadSavedPoints);
  const [difficulty, setDifficulty] =
    useState<DifficultyLevel>(loadSavedDifficulty);
  const [gallery, setGallery] = useState<GalleryEntry[]>(loadSavedGallery);
  const [newlyUnlockedRewards, setNewlyUnlockedRewards] = useState<
    SalonReward[]
  >([]);
  const [awardedInCurrentSession, setAwardedInCurrentSession] =
    useState<number>(0);
  const [lastPointsDisplay, setLastPointsDisplay] = useState<number>(0);
  const [muted, setMuted] = useState<boolean>(loadMutedState);
  const [musicMuted, setMusicMuted] = useState<boolean>(loadMusicMutedState);
  const [userProfile, setUserProfile] =
    useState<UserAccountProfile>(loadSavedProfile);
  const [appSettings, setAppSettings] =
    useState<AppSettings>(loadSavedSettings);

  useEffect(() => {
    soundEngine.setMuted(muted);
    try {
      localStorage.setItem(MUTE_STORAGE_KEY, String(muted));
    } catch {
      // Ignore storage errors
    }
  }, [muted]);

  useEffect(() => {
    soundEngine.setMusicMuted(musicMuted);
    try {
      localStorage.setItem(MUSIC_MUTE_STORAGE_KEY, String(musicMuted));
    } catch {
      // Ignore storage errors
    }
  }, [musicMuted]);

  useEffect(() => {
    return () => soundEngine.stopMusic();
  }, []);

  const totalStars = Object.values(savedStars).reduce((a, b) => a + b, 0);

  const addPoints = (delta: number) => {
    if (delta <= 0) return;
    setTotalPoints((prev) => {
      const next = prev + delta;
      try {
        localStorage.setItem(POINTS_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      if (!next) {
        soundEngine.playTap();
      }
      return next;
    });
  };

  const handleToggleMusic = () => {
    setMusicMuted((prev) => {
      const next = !prev;
      soundEngine.setMusicMuted(next);
      soundEngine.playTap();
      return next;
    });
  };

  const handleSelectDifficulty = (nextDiff: DifficultyLevel) => {
    setDifficulty(nextDiff);
    try {
      localStorage.setItem(DIFFICULTY_STORAGE_KEY, nextDiff);
    } catch {
      // Ignore storage errors
    }
  };

  const handleOpenAccount = (from: GameScreen) => {
    soundEngine.playTap();
    setAccountReturnScreen(from);
    setScreen('ACCOUNT');
  };

  const handleOpenGallery = (from: GameScreen) => {
    soundEngine.playTap();
    setGalleryReturnScreen(from);
    setScreen('GALLERY');
  };

  const handleSaveProfile = (nextProfile: UserAccountProfile) => {
    setUserProfile(nextProfile);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
    } catch {
      // Ignore storage errors
    }
  };

  const handleUpdateSettings = (nextSettings: AppSettings) => {
    setAppSettings(nextSettings);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(nextSettings));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetProgress = () => {
    setSavedStars({});
    setTotalPoints(0);
    setGallery([]);
    setNewlyUnlockedRewards([]);
    setAwardedInCurrentSession(0);
    setLastPointsDisplay(0);
    try {
      localStorage.removeItem(STARS_STORAGE_KEY);
      localStorage.removeItem(POINTS_STORAGE_KEY);
      localStorage.removeItem(GALLERY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSelectCharacter = (char: CharacterProfile) => {
    soundEngine.playTap();
    if (!musicMuted) {
      soundEngine.ensureMusicStarted();
    }
    setSelectedCharacter(char);
    setLook(createInitialLook(char));
    setHistory([]);
    setNewlyUnlockedRewards([]);
    setAwardedInCurrentSession(0);
    setLastPointsDisplay(0);
    setScreen('MAKEUP_ROOM');
  };

  const handleApplyLook = (
    nextLook: MakeoverLook,
    recordHistory = true
  ) => {
    if (recordHistory) {
      setHistory((prev) => [...prev.slice(-29), look]);
    }
    setLook(nextLook);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setLook(previous);
  };

  const handleReset = () => {
    const fresh = createInitialLook(selectedCharacter);
    if (JSON.stringify(look) === JSON.stringify(fresh)) return;
    setHistory((prev) => [...prev.slice(-29), look]);
    setLook(fresh);
  };

  const handleFinishMakeover = () => {
    const result = evaluateMakeover(selectedCharacter, look, difficulty);

    const prevStarsTotal = Object.values(savedStars).reduce((a, b) => a + b, 0);
    const bestForChar = Math.max(
      savedStars[selectedCharacter.id] || 0,
      result.stars
    );
    const nextStarsMap: SavedStarsMap = {
      ...savedStars,
      [selectedCharacter.id]: bestForChar,
    };
    const nextStarsTotal = Object.values(nextStarsMap).reduce(
      (a, b) => a + b,
      0
    );

    const unlockedNow = getNewlyUnlockedRewards(prevStarsTotal, nextStarsTotal);
    setNewlyUnlockedRewards(unlockedNow);

    setSavedStars(nextStarsMap);
    try {
      localStorage.setItem(STARS_STORAGE_KEY, JSON.stringify(nextStarsMap));
    } catch {
      // Ignore storage errors
    }

    const newlyEarned = Math.max(
      0,
      result.pointsEarned - awardedInCurrentSession
    );
    if (newlyEarned > 0) {
      addPoints(newlyEarned);
      setAwardedInCurrentSession(result.pointsEarned);
    }
    setLastPointsDisplay(result.pointsEarned);

    // Save finished look to Makeover Gallery
    const newEntry: GalleryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      characterId: selectedCharacter.id,
      look: { ...look },
      stars: result.stars,
      difficulty,
      pointsEarned: result.pointsEarned,
      createdAt: Date.now(),
    };
    setGallery((prev) => {
      const next = [newEntry, ...prev].slice(0, 24);
      try {
        localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });

    setScreen('FINAL_REVEAL');
  };

  const handleDeleteGalleryEntry = (id: string) => {
    setGallery((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleRestyleGalleryEntry = (entry: GalleryEntry) => {
    const char =
      CHARACTERS.find((c) => c.id === entry.characterId) || CHARACTERS[0];
    setSelectedCharacter(char);
    setLook({ ...createInitialLook(char), ...entry.look });
    setHistory([]);
    setNewlyUnlockedRewards([]);
    setAwardedInCurrentSession(0);
    setLastPointsDisplay(0);
    setScreen('MAKEUP_ROOM');
  };

  const handlePlayAgain = () => {
    setLook(createInitialLook(selectedCharacter));
    setHistory([]);
    setNewlyUnlockedRewards([]);
    setAwardedInCurrentSession(0);
    setLastPointsDisplay(0);
    setScreen('MAKEUP_ROOM');
  };

  const currentIdx = CHARACTERS.findIndex((c) => c.id === selectedCharacter.id);
  const nextCharacter =
    currentIdx >= 0 && currentIdx < CHARACTERS.length - 1
      ? CHARACTERS[currentIdx + 1]
      : null;

  const handleNextCharacter = () => {
    if (nextCharacter) {
      handleSelectCharacter(nextCharacter);
    } else {
      setScreen('CHARACTER_SELECT');
    }
  };

  return (
    <main className="min-h-[100dvh] w-full flex items-center justify-center bg-gradient-to-br from-[#FDE8F0] via-[#FFF6F9] to-[#FBCFE8]/55 sm:p-4">
      {/* Responsive Portrait Mobile Screen Container */}
      <div className="w-full h-[100dvh] sm:max-w-[430px] sm:h-[min(92dvh,840px)] sm:rounded-[36px] sm:border-[5px] sm:border-white sm:shadow-[0_24px_64px_-16px_rgba(190,24,93,0.28)] overflow-hidden bg-[#FFF5F8] flex flex-col pb-[env(safe-area-inset-bottom)]">
        {/* Active Game Screen */}
        <div className="flex-1 min-h-0 overflow-hidden">
          {screen === 'WELCOME' && (
            <WelcomeScreen
              onPlay={() => {
                soundEngine.playTap();
                if (!musicMuted) {
                  soundEngine.ensureMusicStarted();
                }
                setScreen('CHARACTER_SELECT');
              }}
              onOpenGallery={() => handleOpenGallery('WELCOME')}
              onOpenAccount={() => handleOpenAccount('WELCOME')}
              muted={muted}
              onToggleMute={handleToggleMute}
              musicMuted={musicMuted}
              onToggleMusic={handleToggleMusic}
              savedStars={savedStars}
              totalPoints={totalPoints}
              galleryCount={gallery.length}
              avatarColor={userProfile.avatarColor}
            />
          )}

          {screen === 'CHARACTER_SELECT' && (
            <CharacterSelectScreen
              onBack={() => {
                soundEngine.playTap();
                setScreen('WELCOME');
              }}
              onOpenAccount={() => handleOpenAccount('CHARACTER_SELECT')}
              onOpenGallery={() => handleOpenGallery('CHARACTER_SELECT')}
              onSelectCharacter={handleSelectCharacter}
              savedStars={savedStars}
              totalPoints={totalPoints}
              difficulty={difficulty}
              onSelectDifficulty={handleSelectDifficulty}
              avatarColor={userProfile.avatarColor}
              muted={muted}
              onToggleMute={handleToggleMute}
              musicMuted={musicMuted}
              onToggleMusic={handleToggleMusic}
            />
          )}

          {screen === 'MAKEUP_ROOM' && (
            <MakeupRoom
              character={selectedCharacter}
              look={look}
              history={history}
              difficulty={difficulty}
              totalStars={totalStars}
              onApplyLook={handleApplyLook}
              onUndo={handleUndo}
              onReset={handleReset}
              onBack={() => {
                soundEngine.playTap();
                setScreen('CHARACTER_SELECT');
              }}
              onFinish={handleFinishMakeover}
              muted={muted}
              onToggleMute={handleToggleMute}
              musicMuted={musicMuted}
              onToggleMusic={handleToggleMusic}
              sparklesEnabled={appSettings.sparklesEnabled}
              showHints={appSettings.showHints}
            />
          )}

          {screen === 'FINAL_REVEAL' && (
            <FinalMakeoverScreen
              character={selectedCharacter}
              look={look}
              difficulty={difficulty}
              hasNextCharacter={Boolean(nextCharacter)}
              totalPoints={totalPoints}
              pointsAwardedThisLook={lastPointsDisplay}
              newlyUnlockedRewards={newlyUnlockedRewards}
              onEditLook={() => setScreen('MAKEUP_ROOM')}
              onPlayAgain={handlePlayAgain}
              onNextCharacter={handleNextCharacter}
              onOpenGallery={() => handleOpenGallery('FINAL_REVEAL')}
            />
          )}

          {screen === 'GALLERY' && (
            <GalleryScreen
              entries={gallery}
              onBack={() => setScreen(galleryReturnScreen)}
              onRestyle={handleRestyleGalleryEntry}
              onDelete={handleDeleteGalleryEntry}
              onStartNew={() => setScreen('CHARACTER_SELECT')}
            />
          )}

          {screen === 'ACCOUNT' && (
            <AccountScreen
              profile={userProfile}
              settings={appSettings}
              muted={muted}
              musicMuted={musicMuted}
              totalPoints={totalPoints}
              savedStars={savedStars}
              galleryCount={gallery.length}
              onBack={() => setScreen(accountReturnScreen)}
              onSaveProfile={handleSaveProfile}
              onUpdateSettings={handleUpdateSettings}
              onToggleMute={handleToggleMute}
              onToggleMusic={handleToggleMusic}
              onResetProgress={handleResetProgress}
            />
          )}
        </div>

        {/* Dedicated Bottom Ad Slot */}
        <AdBannerSlot onRewardPoints={addPoints} />
      </div>
    </main>
  );
}
