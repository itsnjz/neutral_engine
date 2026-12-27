type Matrix = number[][];

function dotss(a: Vector, b: Vector): number {
  if (a.length !== b.length) {
    throw new Error("Vector is");
  }
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum = sum + a[i] * b[i];
  }
  return sum;
}

function matVecMul(matrix: Matrix, vec: Vector): Vector {
  return matrix.map((row) => dotss(row, vec));
}

const scaleMatrix = [
  [2, 0],
  [0, 3],
];

const point = [4, 5];

const first = [
  [2, 3],
  [1, 4],
];

const second = [5, 2];

console.log(matVecMul(scaleMatrix, point));
console.log(matVecMul(first, second));

function matMul(a: Matrix, b: Matrix): Matrix {
  const result: Matrix = [];

  for (const row of a) {
    const newRow: Vector = [];
    for (let j = 0; j < b[0].length; j++) {
      const col = b.map((bRow) => bRow[j]);
      newRow.push(dotss(row, col));
    }
    result.push(newRow);
  }
  return result;
}

// console.log(matMul(first, second))
