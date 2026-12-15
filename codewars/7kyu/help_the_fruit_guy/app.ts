export function removeRotten(bagOfFruits: string[] | null) {
  if (Array.isArray(bagOfFruits) && bagOfFruits.length > 0) {
    let arr = bagOfFruits;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i].includes("rotten")) {
        arr[i] = arr[i].toLowerCase().replace("rotten", "");
      }
    }
    return arr;
  } else {
    return [];
  }
}
