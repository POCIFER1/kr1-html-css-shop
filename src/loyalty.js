export const welcomePoints = 100;
export const earnRate = 5;
export const redemptionLimit = 20;

export function estimateLoyalty(total) {
  const redemption = Math.min(welcomePoints, Math.floor(total * redemptionLimit / 100));
  return {
    redemption,
    earned: Math.floor((total - redemption) * earnRate / 100),
  };
}
