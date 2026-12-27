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

type ActivationFunction = (x: number) => number;

function neuron(
  inputs: Vector,
  weights: Vector,
  bias: number,
  activation: ActivationFunction,
): number {
  let result = 0;
  result = dotProduct(inputs, weights) + bias;
  result = activation(result);
  return result;
}

console.log(neuron([1, 2], [3, 4], 0, relu));
// Expected: 11

console.log(neuron([1, 2], [3, 4], -15, relu));
// Expected: 0

console.log(neuron([0, 0], [1, 1], 0, sigmoid));
// Expected: 0.5

console.log(neuron([5, 7, 4], [0.8, 0.3, -0.6], -2, sigmoid));
// Expected: approximately 0.8455

console.log(neuron([1, 2], [1, 1], -3, tanh));
// Expected: 0

function denseLayer(
  inputs: Vector,
  weights: Matrix,
  biases: Vector,
  activation: ActivationFunction,
): Vector {
  const weightedSums = matVecMul(weights, inputs);
  const result = add(weightedSums, biases);
  return result.map(activation);
}

console.log(
  denseLayer(
    [1, 2, 3],
    [
      [0.2, 0.4, 0.6],
      [0.1, 0.3, 0.5],
    ],
    [0.5, -0.5],
    sigmoid,
  ),
);

// Expected: approximately [0.9644, 0.8455]
type Layer = {
  weights: Matrix;
  biases: Vector;
  activation: ActivationFunction;
};

function forward(inputs: Vector, layers: Layer[]): Vector {
  let current = inputs;
  for (const layer of layers) {
    current = denseLayer(
      current,
      layer.weights,
      layer.biases,
      layer.activation,
    );
  }
  return current;
}

const layers: Layer[] = [
  {
    weights: [
      [1, 2],
      [3, -1],
    ],
    biases: [0, 0],
    activation: relu,
  },
  { weights: [[1, 2]], biases: [0], activation: sigmoid },
];

console.log(forward([1, 2], layers));

// Expected: [0.9990889488055994]
function mse(predicted: Vector, actual: Vector): number {
  if (predicted.length !== actual.length) {
    throw new Error("Vectors must have the same length");
  }
  if (predicted.length === 0) {
    throw new Error("Vectors cannot be empty");
  }
  let sum = 0;
  for (const [index, value] of predicted.entries()) {
    const diff = value - actual[index];
    sum += diff ** 2;
  }
  return sum / predicted.length;
}

console.log(mse([3, 5, 4], [2, 4, 6]));
// Expected: 2

console.log(mse([1, 2, 3], [1, 2, 3]));
// Expected: 0

console.log(mse([0, 0, 0], [1, 2, 3]));
// Expected: 4.666666666666667

console.log(mse([10], [5]));
// Expected: 25

try {
  console.log(mse([1, 2], [1, 2, 3]));
} catch (error) {
  console.log((error as Error).message);
}
// Expected: Vectors must have the same length
// Expected: Error

type MathFunction = (x: number) => number;

function derivative(fn: MathFunction, x: number, h: number = 0.0001): number {
  if (!Number.isFinite(h) || h <= 0) {
    throw new Error("Step size must be positive and finite");
  }
  const forward = fn(x + h);
  const backward = fn(x - h);
  const diff = forward - backward;
  return diff / (2 * h);
}

const square = (x: number) => x ** 2;
const cube = (x: number) => x ** 3;
const linear = (x: number) => 5 * x + 2;

console.log(derivative(square, 3));
// Expected: approximately 6

console.log(derivative(square, -2));
// Expected: approximately -4

console.log(derivative(cube, 2));
// Expected: approximately 12

console.log(derivative(linear, 10));
// Expected: approximately 5

console.log(derivative(Math.sin, 0));
// Expected: approximately 1

console.log(derivative(square, 0));
// Expected: 0
