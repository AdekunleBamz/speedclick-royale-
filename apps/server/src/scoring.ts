/**
 * Calculates the score based on the time taken to click a target.
 * Faster clicks result in higher scores.
 * @param clickTime The time in milliseconds when the target was clicked.
 * @param targetSpawnTime The time in milliseconds when the target appeared.
 * @returns The calculated score.
 */
export function calculateScore(clickTime: number, targetSpawnTime: number = Date.now()): number {
  const timeDiff = clickTime - targetSpawnTime;
  if (timeDiff < 0) return 0; // Invalid click time

  const baseScore = 10;
  const speedBonus = Math.max(0, 100 - Math.floor(timeDiff / 10)); // Bonus decreases with time

  return baseScore + speedBonus;
}
