import * as fs from "node:fs";

const programInput: string = fs.readFileSync("day-3-input.txt", "utf-8");
const map = programInput
  .trimEnd()
  .split(/\r?\n/)
  .map((row) => row.split(""));

const numRows = map.length;
const numCols = map[0]?.length ?? 0;

const isTree = (row: number, col: number): boolean =>
  row >= 0 &&
  row < numRows &&
  col >= 0 &&
  col < numCols &&
  map[row]![col] === "#";

const findNumberOfBoxes = (): number => {
  let boxes: number = 0;
  const trees: [number, number][] = [];

  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      if (isTree(r, c)) {
        trees.push([r, c]);
      }
    }
  }

  for (const tree of trees) {
    const [row, col] = tree;
    let currentRow = row + 1;
    let currentCol = col + 1;
    while (currentRow < numRows && currentCol < numCols) {
      if (
        isTree(currentRow, currentCol) &&
        isTree(currentRow, col) &&
        isTree(row, currentCol)
      ) {
        boxes++;
      }
      currentRow++;
      currentCol++;
    }
  }
  return boxes;
};

console.log("Number of boxes found:", findNumberOfBoxes());
