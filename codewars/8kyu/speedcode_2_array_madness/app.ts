export function arrayMadness(a: number[], b: number[]): boolean {
  let aTotal: number = a.reduce((sum, num) => sum + num ** 2, 0);
  let bTotal: number = b.reduce((sum, num) => sum + num ** 3, 0);
  return aTotal > bTotal;
}
