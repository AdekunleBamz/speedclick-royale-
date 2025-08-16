/**
 * A placeholder for client-side scoring logic.
 * In a real game, this would mirror the server's scoring logic for immediate feedback.
 */
export function calculateScore(clickTime: number, targetSpawnTime: number): number {
  const timeDiff = clickTime - targetSpawnTime;
  if (timeDiff < 0) return 0;

  const baseScore = 10;
  const speedBonus = Math.max(0, 100 - Math.floor(timeDiff / 10));

  return baseScore + speedBonus;
}
