import * as fs from "node:fs";

const programInput: string = fs.readFileSync("day-4-input.txt", "utf-8");
const inputBarcodes = programInput.trimEnd().split(/\r?\n/);

const getMinimumInstructions = (barcode: string): number => {
	let result = 0;

	const fallback = [...barcode].find((char) => char !== "?") ?? "r";

	// The first compatible period is the shortest one.
	for (let period = 1; period <= barcode.length; period++) {
		const slots: (string | undefined)[] = Array(period).fill(undefined);
		let compatible = true;

		for (let i = 0; i < barcode.length; i++) {
			const char = barcode[i];
			if (char === "?") continue;

			const slot = i % period;
			if (slots[slot] !== undefined && slots[slot] !== char) {
				compatible = false;
				break;
			}
			slots[slot] = char;
		}

		if (compatible) {
			const pattern = slots.map((char) => char ?? fallback).join("");
			result = pattern.length;
			break;
		}
	}

	// console.log("Barcode:", barcode, "Instructions:", result);

	return result;
};

const calculateTotal = (barcodes: string[]): number => {
	let total = 0;
	for (const barcode of barcodes) {
		total += getMinimumInstructions(barcode);
	}

	return total;
};

console.log("Part 1 instructions needed:", calculateTotal(inputBarcodes));
console.log(
	"Part 2 instructions needed:",
	getMinimumInstructions(inputBarcodes.join("")),
);
