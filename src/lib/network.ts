// 網目のグラフィック（メインビジュアル・区切り線）で共通して使う処理

export type Point = { x: number; y: number; r: number };
export type Line = { x1: number; y1: number; x2: number; y2: number };

// 0 以上 1 未満の乱数を返す関数を作る
// 同じ種（seed）からは毎回同じ順番の乱数が出るので、ビルドのたびに形が変わらない
export const createRandom = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// 小数第1位までに丸める（HTML に書き出す数値を短くするため）
export const round = (value: number) => Math.round(value * 10) / 10;

// 2つの点を結ぶ線
export const toLine = (a: Point, b: Point): Line => ({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
