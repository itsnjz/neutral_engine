import type { Matrix, Vector } from "./type";

function dotProduct(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error("Not implemented");
  }
  let sum = 0;
  for (const [index, num] of a.entries()) {
    sum += num * b[index];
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

function matVecMul(matrix: Matrix, vec: Vector): Vector {
  return matrix.map((row) => dotProduct(row, vec));
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
];

console.log(matVecMul(matrix, [2, 3, 4]));

function matMul(a: Matrix, b: Matrix): Matrix {
  const result: Matrix = [];
  for (const row of a) {
    const newRow: Vector = [];
    for (let j = 0; j < b[0].length; j++) {
      const col = b.map((bRow) => bRow[j]);
      newRow.push(dotProduct(row, col));
    }
    result.push(newRow);
  }
  return result;
}

const a = [
  [1, 2],
  [3, 4],
];

const b = [
  [5, 6],
  [7, 8],
];

console.log(matMul(a, b));

function relu(x: number): number {
  return Math.max(0, x);
}

function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

function tanh(x: number): number {
  return (Math.exp(x) - Math.exp(-x)) / (Math.exp(x) + Math.exp(-x));
}
