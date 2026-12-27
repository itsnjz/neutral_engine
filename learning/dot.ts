import type { Vector } from "./type";

export function dot(a: Vector, b: Vector): number {
  if (a.length !== b.length) {
    throw new Error("Vectors must have the same length");
  }
  return a.reduce((sum, val, i) => sum + val * b[i], 0);
}

// Example
const right: Vector = [1, 0];
const up: Vector = [0, 1];
const diagonal: Vector = [2, 2];

console.log(dot(right, up)); // 0  (perpendicular)
console.log(dot(right, diagonal)); // 2  (same general direction)

type Vectors = number[];
function dots(a: Vectors, b: Vectors): number {
  if (a.length !== b.length) {
    throw new Error("Vectors must have the same length");
  }
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum = sum + a[i] * b[i];
  }
  return sum;
}

const a = [3, -2, 5];
const b = [2, 4, -1];

console.log(dots(a, b));
