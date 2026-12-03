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
  const trees: [number, number][] = [];
  let boxes: number = 0;

  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      if (isTree(r, c)) {
        trees.push([r, c]);
      }
    }
  }

  for (const tree1 of trees) {
    const [r1, c1] = tree1;
    for (const tree2 of trees) {
      if (tree1 === tree2) continue;
      const [r2, c2] = tree2;

      const dr = r2 - r1;
      const dc = c2 - c1;

      if (isTree(r1 - dc, c1 + dr) && isTree(r2 - dc, c2 + dr)) {
        boxes++;
      }

      if (isTree(r1 + dc, c1 - dr) && isTree(r2 + dc, c2 - dr)) {
        boxes++;
      }
    }
  }
  return boxes / 8;
};

console.log("Number of boxes found:", findNumberOfBoxes());
