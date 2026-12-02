import * as fs from "node:fs";

const input: string = fs.readFileSync("day-1-input.txt", "utf-8");

const inputValues: number[] = input
  .trim()
  .split(/\s+/)
  .filter(Boolean)
  .map(Number);

const countReocurring = (input: number[]): [string, number][] => {
  let values: Record<number, number> = {};

  for (const i of input) {
    if (values[i]) {
      values[i] += 1;
    } else {
      values[i] = 1;
    }
  }
  return Object.entries(values);
};

const result = countReocurring(inputValues);

// First Part
console.log(
  result
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((acc, key) => acc * Number(key[0]), 1),
);

// Second Part
console.log(
  result
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((acc, key) => acc * Number(key[0]), 1),
);
