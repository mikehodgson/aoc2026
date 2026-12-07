import * as fs from "node:fs";

type Point = { row: number; col: number };

const programInput: string[] = fs
    .readFileSync("day-6-input.txt", "utf-8")
    .trimEnd()
    .split(/\r?\n/);

const buildGraph = (inputLines: string[]) => {
    const adjacentMap = new Map<number, Set<number>>();

    const ensureNode = (node: number) => {
        if (!adjacentMap.has(node)) adjacentMap.set(node, new Set());
    };

    for (const line of inputLines) {
        const trimmed = line.trim();
        if (!trimmed) continue;

        const [nodeText, connectionsText] = trimmed.split("-");
        const node = Number(nodeText?.trim());
        ensureNode(node);

        if (connectionsText) {
            for (const connectionText of connectionsText.split(",")) {
                const neighbor = Number(connectionText.trim());
                ensureNode(neighbor);
                adjacentMap.get(node)!.add(neighbor);
                adjacentMap.get(neighbor)!.add(node);
            }
        }
    }

    return adjacentMap;
};

const findCenter = (adjacentMap: Map<number, Set<number>>) => {
    const visited = new Set<number>();
    let currentLayer: number[] = [];

    for (const [node, connections] of adjacentMap) {
        if (connections.size < 4) {
            currentLayer.push(node);
            visited.add(node);
        }
    }

    while (visited.size < adjacentMap.size) {
        const nextLayer: number[] = [];

        for (const current of currentLayer) {
            for (const neighbor of adjacentMap.get(current) ?? []) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    nextLayer.push(neighbor);
                }
            }
        }

        currentLayer = nextLayer;
    }

    return currentLayer;
};

const distancesFrom = (
    start: number,
    adjacentMap: Map<number, Set<number>>,
) => {
    const distances = new Map<number, number>([[start, 0]]);
    const queue = [start];

    for (let index = 0; index < queue.length; index++) {
        const current = queue[index]!;
        for (const neighbor of adjacentMap.get(current) ?? []) {
            if (!distances.has(neighbor)) {
                distances.set(neighbor, distances.get(current)! + 1);
                queue.push(neighbor);
            }
        }
    }

    return distances;
};

const recoverGridCoordinates = (
    adjacentMap: Map<number, Set<number>>,
    sideLength: number,
) => {
    const corners = [...adjacentMap]
        .filter(([, connections]) => connections.size === 2)
        .map(([node]) => node);

    const firstCorner = corners[0]!;
    const distancesFromFirst = distancesFrom(firstCorner, adjacentMap);
    const oppositeCorner = corners
        .slice(1)
        .find((corner) => distancesFromFirst.get(corner) === sideLength - 1);

    const distancesFromSecond = distancesFrom(oppositeCorner!, adjacentMap);
    const coordinates = new Map<number, Point>();

    for (const node of adjacentMap.keys()) {
        const firstDistance = distancesFromFirst.get(node);
        const secondDistance = distancesFromSecond.get(node);

        const row = (firstDistance! + secondDistance! - sideLength + 1) / 2;
        const col = firstDistance! - row;
        coordinates.set(node, { row, col });
    }

    return coordinates;
};

const orientGrid = (
    coordinates: Map<number, Point>,
    sideLength: number,
    targets: Map<number, Point>,
) => {
    const firstTarget = targets.get(1);
    const firstPoint = coordinates.get(1);

    for (const flip of [false, true]) {
        for (let rotations = 0; rotations < 4; rotations++) {
            const transform = (point: Point): Point => {
                let { row, col } = point;
                if (flip) col = sideLength - 1 - col;

                for (let turn = 0; turn < rotations; turn++) {
                    [row, col] = [col, sideLength - 1 - row];
                }
                return { row, col };
            };

            const transformedFirst = transform(firstPoint!);
            const rowOffset = firstTarget!.row - transformedFirst.row;
            const colOffset = firstTarget!.col - transformedFirst.col;
            const candidate = new Map<number, Point>();

            for (const [node, point] of coordinates) {
                const transformed = transform(point);
                candidate.set(node, {
                    row: transformed.row + rowOffset,
                    col: transformed.col + colOffset,
                });
            }

            const matchesTargets = [...targets].every(([node, target]) => {
                const point = candidate.get(node);
                return point?.row === target.row && point.col === target.col;
            });

            if (matchesTargets) return candidate;
        }
    }
};

const adjacentMap = buildGraph(programInput);
const sideLength = Math.sqrt(adjacentMap.size);

const centerNodes = findCenter(adjacentMap);
const originalCoordinates = recoverGridCoordinates(adjacentMap, sideLength);
const alignedCoordinates = orientGrid(
    originalCoordinates,
    sideLength,
    new Map([
        [1, { row: 11, col: 20 }],
        [2, { row: 10, col: 22 }],
        [3, { row: 12, col: 20 }],
    ]),
);

console.log("Center node:", centerNodes);
console.log(
    "7 coordinate(s):",
    [7].map((node) => ({ node, ...alignedCoordinates!.get(node)! })),
);