import * as fs from "node:fs";
import sqrt from "bigint-isqrt";

interface passwordConfig {
    seed: string;
    start: number;
    length: number;
}

const OFFSET = 100_000_000_000_000n;
const programInput: string[] = fs
    .readFileSync("day-8-input.txt", "utf-8")
    .trimEnd()
    .split(/\r?\n/);
const passwordConfig: passwordConfig = {
    seed: "",
    start: 0,
    length: 0,
};

const reverseString = (str: string): string => str.split("").reverse().join("");

const getOriginalIndex = (p: bigint, l: bigint): number => {
    while (p > l) {
        const diff = p - l;
        const k = (sqrt(8n * diff - 7n) + 1n) / 2n;
        p = l + (k * (k + 1n)) / 2n + k - p;
    }
    return Number(p - 1n);
};

const getSubstringAtOffset = () => {
    const startPos = BigInt(passwordConfig.start) + OFFSET + 0n;
    const result: string[] = [];
    for (let i = 0; i < BigInt(passwordConfig.length); i++) {
        const origIdx = getOriginalIndex(
            startPos + BigInt(i),
            BigInt(passwordConfig.seed.length),
        );
        if (passwordConfig.seed[origIdx]) {
            result[i] = passwordConfig.seed[origIdx];
        }
    }

    return result.join("");
};

for (const line of programInput) {
    if (line.toLowerCase().startsWith("seed:")) {
        passwordConfig.seed = line.split(":")[1]!.trim();
    } else if (line.toLowerCase().startsWith("password start:")) {
        passwordConfig.start =
            parseInt(line.split(":")[1]!.trim(), 10);
    } else if (line.toLowerCase().startsWith("password length:")) {
        passwordConfig.length = parseInt(line.split(":")[1]!.trim(), 10);
    }
}

console.log(getSubstringAtOffset());
