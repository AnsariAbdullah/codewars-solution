function removeRotten(bagOfFruits) {
  if (!bagOfFruits) return [];

  return bagOfFruits.map((x) => x.replace("rotten", "").toLowerCase());
}

// alternate solution
function removeRotten(bagOfFruits) {
  return bagOfFruits
    ? bagOfFruits.map((x) => x.replace("rotten", "").toLowerCase())
    : [];
}
