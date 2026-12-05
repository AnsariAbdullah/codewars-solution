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

// alternate solution
function stringy(size) {
  if (size === 0) return "";
  let res = "";
  for (let i = 0; i < size; i++) {
    res += i % 2 == 0 ? "1" : "0";
  }
  return res;
}
