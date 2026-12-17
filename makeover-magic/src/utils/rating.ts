import { createInitialLook, SALON_REWARDS } from '../data/salonData';
import {
  CharacterProfile,
  DifficultyLevel,
  MakeoverLook,
  SalonReward,
} from '../types/game';

export interface GoalEvaluation {
  id: string;
  label: string;
  done: boolean;
}

export interface MakeoverRating {
  stars: number;
  pointsEarned: number;
  headline: string;
  compliment: string;
  goalsCompleted: number;
  totalGoals: number;
  goalResults: GoalEvaluation[];
}

export function getSalonRank(totalPoints: number): string {
  if (totalPoints >= 1200) return 'Salon Icon';
  if (totalPoints >= 600) return 'Glam Director';
  if (totalPoints >= 250) return 'Rising Artist';
  return 'Apprentice Stylist';
}

export function getUnlockedRewards(totalStars: number): SalonReward[] {
  return SALON_REWARDS.filter((r) => totalStars >= r.requiredStars);
}

export function getNewlyUnlockedRewards(
  prevStars: number,
  nextStars: number
): SalonReward[] {
  if (nextStars <= prevStars) return [];
  return SALON_REWARDS.filter(
    (r) => prevStars < r.requiredStars && nextStars >= r.requiredStars
  );
}

export function evaluateMakeover(
  character: CharacterProfile,
  look: MakeoverLook,
  difficulty: DifficultyLevel = 'easy'
): MakeoverRating {
  const base = createInitialLook(character);
  let score = 0;

  if (look.foundation) score += 1;
  if (look.blush) score += 1;
  if (look.highlighter) score += 0.75;
  if (look.eyeshadow) score += 1;
  if (look.eyeliner) score += 0.9;
  if (look.mascara) score += 0.9;
  if (look.brows) score += 0.65;
  if (look.lipstick) score += 1.4;
  if (look.facegems) score += 0.65;

  const hairChanged =
    look.hairstyle !== base.hairstyle || look.haircolor !== base.haircolor;
  if (hairChanged) score += 1.25;

  const accessoryCount = [look.headwear, look.earrings, look.necklace].filter(
    Boolean
  ).length;
  if (accessoryCount >= 1) score += 0.9;
  if (accessoryCount >= 2) score += 0.6;

  const goalResults: GoalEvaluation[] = character.goals.map((g) => ({
    id: g.id,
    label: g.label,
    done: g.check(look),
  }));
  const goalsCompleted = goalResults.filter((g) => g.done).length;
  const totalGoals = goalResults.length;

  let stars = 1;
  if (difficulty === 'easy') {
    const weighted = score + goalsCompleted * 0.7;
    if (weighted >= 7.5) stars = 5;
    else if (weighted >= 5.5) stars = 4;
    else if (weighted >= 3.8) stars = 3;
    else if (weighted >= 2) stars = 2;
  } else if (difficulty === 'medium') {
    const weighted = score + goalsCompleted * 1.1;
    if (weighted >= 9.5 && goalsCompleted >= 2) stars = 5;
    else if (weighted >= 6.8 && goalsCompleted >= 1) stars = 4;
    else if (weighted >= 4.2) stars = 3;
    else if (weighted >= 2.2) stars = 2;
  } else {
    // Hard (Runway Rush): requires full goal completion + rich styling for 5 stars
    if (goalsCompleted === totalGoals && score >= 7.2) stars = 5;
    else if (goalsCompleted >= 2 && score >= 5.5) stars = 4;
    else if (score >= 4 && goalsCompleted >= 1) stars = 3;
    else if (score >= 2.2) stars = 2;
  }

  const difficultyMultiplier =
    difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.25 : 1;

  const rawPoints =
    Math.round(score * 18) + stars * 15 + goalsCompleted * 15;
  const pointsEarned = Math.max(25, Math.round(rawPoints * difficultyMultiplier));

  const headlines: Record<number, string> = {
    5: 'Showstopper Glam!',
    4: 'Runway Ready Glow',
    3: 'Chic Salon Look',
    2: 'Sweet Pastel Touch',
    1: 'Fresh Natural Start',
  };

  const parts: string[] = [];
  if (look.lipstick) parts.push('gorgeous lips');
  if (look.eyeshadow || look.eyeliner || look.mascara)
    parts.push('sparkling eyes');
  if (look.blush || look.foundation || look.highlighter)
    parts.push('a radiant complexion');
  if (hairChanged || accessoryCount > 0 || look.facegems)
    parts.push('dreamy styling');

  const compliment =
    goalsCompleted === totalGoals && totalGoals > 0
      ? `All ${totalGoals} style goals nailed! ${character.name} is runway-ready!`
      : parts.length > 0
        ? `${character.name} loves her ${parts.slice(0, 3).join(', ')}!`
        : `Try adding blush, eyeshadow, lipstick, and accessories for more stars!`;

  return {
    stars,
    pointsEarned,
    headline: headlines[stars],
    compliment,
    goalsCompleted,
    totalGoals,
    goalResults,
  };
}
