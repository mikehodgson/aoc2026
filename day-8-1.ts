import * as fs from "node:fs";

interface passwordConfig {
    seed: string;
    start: number;
    length: number;
}

const programInput: string[] = fs.readFileSync("day-8-input.txt", "utf-8").trimEnd().split(/\r?\n/);
const passwordConfig: passwordConfig = {
    seed: "",
    start: 0,
    length: 0
};

const reverseString = (str: string): string => str.split("").reverse().join("");

for (const line of programInput) {
    if (line.toLowerCase().startsWith("seed:")) {
        passwordConfig.seed = line.split(":")[1]!.trim();
    } else if (line.toLowerCase().startsWith("password start:")) {
        passwordConfig.start = parseInt(line.split(":")[1]!.trim(), 10);
    } else if (line.toLowerCase().startsWith("password length:")) {
        passwordConfig.length = parseInt(line.split(":")[1]!.trim(), 10);
    }
}

let finalPassword: string = passwordConfig.seed;
let count: number = 1;

while (finalPassword.length < (passwordConfig.length + passwordConfig.start)) {
    finalPassword = finalPassword + reverseString(finalPassword.slice(count-1, (count-1 + count)));
    count++;
}

finalPassword = finalPassword.slice(passwordConfig.start - 1, passwordConfig.start - 1 + passwordConfig.length);

console.log(finalPassword);
