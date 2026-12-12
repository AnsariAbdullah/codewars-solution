function removeRotten(bagOfFruits) {
  if (!bagOfFruits) return [];

  return bagOfFruits.map((x) => x.replace("rotten", "").toLowerCase());
}
