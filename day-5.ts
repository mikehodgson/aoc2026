import * as fs from "node:fs";
const programInput: string = fs.readFileSync("day-5-input.txt", "utf-8");
const inputMicrowaveButtons = programInput.trimEnd().split(/\s/);

const processButton = (button: string, currentTotal: number): number => {
    if (button.match(/^\d+$/)) {
        return Number(currentTotal.toString().concat(button.toString()));
    } else if (button.match(/\*\d+$/)) {
        const multiplier = Number(button.replace("*", ""));
        return currentTotal * multiplier;
    } else if (button.match(/\/\d+$/)) {
        const divisor = Number(button.replace("/", ""));
        return Math.floor(currentTotal / divisor);
    } else if (button.match(/^\d+\-\>\d+$/)) {
        const [from, to] = button.split("->").map(Number);
        const newTotal = currentTotal.toString().replaceAll(from!.toString(), to!.toString());
        return Number(newTotal);
    } else if (button == 'oct') {
        return Number(currentTotal.toString(8));
    } else if (button == 'bksp') {
        const currentTotalStr = currentTotal.toString();
        const newTotal = Number(currentTotalStr.slice(0, currentTotalStr.length - 1));
        return isNaN(newTotal) ? 0 : newTotal;
    }
    return 0;
};

// Part 1
const generateButtonCombinations = (buttons: string[]): string[][] => {
    const combinations: string[][] = [];

    buttons = buttons.map(button => button.replace(/[\[\]]/g, ""));

    for (const firstButton of buttons) {
        combinations.push([firstButton]);
        for (const secondButton of buttons) {
            combinations.push([firstButton, secondButton]);
            for (const thirdButton of buttons) {
                combinations.push([firstButton, secondButton, thirdButton]);
            }
        }
    }

    return combinations;
};

const processButtons = (buttons: string[]): number => {
    let total = 0;
    let foundValues = [] as number[];

    const buttonCombinations = generateButtonCombinations(buttons);
    for (const combination of buttonCombinations) {
        total = 0;
        for (const button of combination) {
            total = processButton(button, total);
        }
        // console.log(total, ":", combination);
        if (!foundValues.includes(total)) {
            foundValues.push(total);
        }
    }
    return foundValues.reduce((acc, val) => acc + val);
};

console.log(processButtons(inputMicrowaveButtons));


// Part 2
const processButtonsNoLimit = (buttons: string[]): number => {
    const normalizedButtons = buttons.map(button => button.replace(/[\[\]]/g, ""));
    const foundValues = new Set<number>([0]);
    const pending = [0];

    // Equal totals have identical possible continuations, so explore each only once.
    for (let i = 0; i < pending.length; i++) {
        for (const button of normalizedButtons) {
            const total = processButton(button, pending[i]!);
            if (!Number.isFinite(total) || total.toString().length > 4 || foundValues.has(total)) {
                continue;
            }
            foundValues.add(total);
            pending.push(total);
        }
    }

    return [...foundValues].reduce((acc, val) => acc + val, 0);
};

console.log(processButtonsNoLimit(inputMicrowaveButtons));