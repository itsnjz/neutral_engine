import type { Vector } from "./type";

function dotProduct(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error("Not implemented");
  }
  let sum = 0;
  // for (let i = 0; i < a.length; i++) {
  //   sum = sum + a[i] * b[i];
  // }
  // return sum;
  for (const [index, num] of a.entries()) {
    return (sum += num * b[index]);
  }
  return sum;
}

console.log(dotProduct([1, 2, 3], [4, 5, 6]));

function add(a: Vector, b: Vector): Vector {
  const result: Vector = [];
  if (a.length !== b.length) {
    throw new Error("Not same size");
  }
  for (const [index, value] of a.entries()) {
    result.push(value + b[index]);
  }
  return result;
}

console.log(add([1, 2, 3], [4, 5, 6]));
