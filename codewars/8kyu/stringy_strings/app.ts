export const stringy = (n: number): string => {
  if (n === 0) return "";
  let res: string = "1";
  for (let i = 1; i < n; i++) {
    if (res[i - 1] === "1") {
      res += "0";
    } else {
      res += "1";
    }
  }
  return res;
};
