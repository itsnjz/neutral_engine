import { dot } from "./dot.ts";
import type { Vector } from "./type.ts";
import { add, scale, magnitude } from "./vector.ts";

// dot.ts examples
const right: Vector = [1, 0];
const up: Vector = [0, 1];
const diagonal: Vector = [2, 2];

console.log(dot(right, up)); // 0  (perpendicular)
console.log(dot(right, diagonal)); // 2  (same general direction)

const a = [3, -2, 5];
const b = [2, 4, -1];

console.log(dot(a, b)); // -7

// vector.ts examples
const velocity: Vector = [3, 4];
const wind: Vector = [1, -1];

console.log(add(velocity, wind)); // [4, 3]
console.log(scale(velocity, 2)); // [6, 8]
console.log(magnitude(velocity)); // 5s
