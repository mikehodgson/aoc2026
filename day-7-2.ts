import * as fs from "node:fs";

type Coordinates = { x: number; y: number };
type Equation = {
    coefficients: Map<number, number>;
    result: Coordinates;
};

const epsilon = 1e-10;
const locationIndices = new Map<string, number>();
const equations: Equation[] = [];

const getLocationIndex = (location: string): number => {
    let index = locationIndices.get(location);
    if (index === undefined) {
        index = locationIndices.size;
        locationIndices.set(location, index);
    }
    return index;
};

const addEquation = (
    terms: [string, number][],
    result: Coordinates,
): void => {
    const coefficients = new Map<number, number>();
    for (const [location, coefficient] of terms) {
        const index = getLocationIndex(location);
        const sum = (coefficients.get(index) ?? 0) + coefficient;
        if (sum === 0) {
            coefficients.delete(index);
        } else {
            coefficients.set(index, sum);
        }
    }
    equations.push({ coefficients, result });
};

const programInput = fs.readFileSync("day-7-input.txt", "utf-8");
const inputInstructions = programInput.trimEnd().split(/\r?\n/);

for (const line of inputInstructions) {
    const absolute = line.match(/^([A-Za-z]+) is at (-?\d+),(-?\d+)$/);
    const relative = line.match(
        /^([A-Za-z]+) is ([+-]\d+),([+-]\d+) from ([A-Za-z]+)$/,
    );
    const between = line.match(
        /^([A-Za-z]+) is between ([A-Za-z]+) and ([A-Za-z]+)$/,
    );

    if (absolute) {
        addEquation([[absolute[1]!, 1]], {
            x: Number(absolute[2]),
            y: Number(absolute[3]),
        });
    } else if (relative) {
        addEquation(
            [[relative[1]!, 1], [relative[4]!, -1]],
            { x: Number(relative[2]), y: Number(relative[3]) },
        );
    } else if (between) {
        addEquation(
            [[between[1]!, 2], [between[2]!, -1], [between[3]!, -1]],
            { x: 0, y: 0 },
        );
    } else {
        throw new Error(`Invalid instruction: ${line}`);
    }
}

const subtractEquation = (
    equation: Equation,
    pivot: Equation,
    factor: number,
): void => {
    for (const [index, coefficient] of pivot.coefficients) {
        const difference = (equation.coefficients.get(index) ?? 0) -
            factor * coefficient;
        if (Math.abs(difference) < epsilon) {
            equation.coefficients.delete(index);
        } else {
            equation.coefficients.set(index, difference);
        }
    }
    equation.result.x -= factor * pivot.result.x;
    equation.result.y -= factor * pivot.result.y;
};

// Each equation represents the same relationship independently for x and y.
const pivots = new Map<number, Equation>();
for (const equation of equations) {
    while (equation.coefficients.size > 0) {
        const index = Math.min(...equation.coefficients.keys());
        const coefficient = equation.coefficients.get(index)!;
        const pivot = pivots.get(index);
        if (pivot) {
            subtractEquation(equation, pivot, coefficient);
        } else {
            for (const [term, value] of equation.coefficients) {
                equation.coefficients.set(term, value / coefficient);
            }
            equation.result.x /= coefficient;
            equation.result.y /= coefficient;
            pivots.set(index, equation);
            break;
        }
    }
    if (
        equation.coefficients.size === 0 &&
        (Math.abs(equation.result.x) > epsilon ||
            Math.abs(equation.result.y) > epsilon)
    ) {
        throw new Error("The location instructions are inconsistent");
    }
}

// Eliminate later pivots from earlier rows, leaving only genuinely free variables.
const pivotIndices = [...pivots.keys()].sort((a, b) => a - b);
for (let i = pivotIndices.length - 1; i >= 0; i--) {
    const index = pivotIndices[i]!;
    const pivot = pivots.get(index)!;
    for (let j = 0; j < i; j++) {
        const equation = pivots.get(pivotIndices[j]!)!;
        const factor = equation.coefficients.get(index);
        if (factor !== undefined) {
            subtractEquation(equation, pivot, factor);
        }
    }
}

const getLocationCoordinates = (location: string): Coordinates => {
    const index = locationIndices.get(location);
    const equation = index === undefined ? undefined : pivots.get(index);
    if (!equation || equation.coefficients.size !== 1) {
        throw new Error(`Cannot uniquely determine location ${location}`);
    }
    return equation.result;
};

console.log("X location:", getLocationCoordinates("X"));
