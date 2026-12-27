import type { Vector } from "../type";

export function add(a: Vector, b: Vector): Vector {
  return a.map((val, i) => val + b[i]);
}

export function scale(v: Vector, k: number): Vector {
  return v.map((val) => val * k);
}

export function magnitude(v: Vector): number {
  return Math.hypot(...v);
}

const velocity: Vector = [3, 4];
const wind: Vector = [1, -1];

console.log(add(velocity, wind));
console.log(scale(velocity, 2));
console.log(magnitude(velocity));
