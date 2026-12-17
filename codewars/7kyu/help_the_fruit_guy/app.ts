export function removeRotten(bagOfFruits: string[] | null) {
  if (!bagOfFruits) return [];
  return bagOfFruits.map((x) => x.replace("rotten", "").toLowerCase());
}

// alternate solution
export function removeRottenAlt(bagOfFruits: string[] | null) {
  return bagOfFruits
    ? bagOfFruits.map((x) => x.replace("rotten", "").toLowerCase())
    : [];
}
