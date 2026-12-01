function stringy(size) {
  if (size === 0) return "";
  let res = "1";
  for (let i = 1; i < size; i++) {
    if (res[i - 1] === "1") {
      res += "0";
    } else {
      res += "1";
    }
  }
  return res;
}
