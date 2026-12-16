export function removeRotten(bagOfFruits: string[] | null) {
  if (!bagOfFruits) return [];
  return bagOfFruits.map((x) => x.replace("rotten", "").toLowerCase());
}
