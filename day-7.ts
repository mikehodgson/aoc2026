import * as fs from "node:fs";
const programInput: string = fs.readFileSync("day-7-input.txt", "utf-8");
const inputInstructions = programInput.trimEnd().split(/\r?\n/);

const instructions = inputInstructions.map((line) => {
    const location = line.split(" ")[0];
    const coordinates = line.split(" is at ")[1]?.split(",");
    let relativeToObject = null;
    let betweenObject = null;
    let relativeTo = line.match(
        /is (?<lat>[+-][0-9]+),(?<lng>[+-][0-9]+) from (?<location>[A-Za-z]+)/,
    );
    if (relativeTo) {
        const { lat, lng, location: relativeLocation } = relativeTo.groups!;
        relativeToObject = {
            x: parseInt(lat!),
            y: parseInt(lng!),
            location: relativeLocation!,
        };
    }
    let between = line.match(
        /is between (?<location1>[A-Za-z]+) and (?<location2>[A-Za-z]+)/,
    );
    if (between) {
        const { location1, location2 } = between.groups!;
        betweenObject = { location1, location2 };
    }
    return {
        location: location,
        coordinates: coordinates
            ? { x: parseInt(coordinates[0]!), y: parseInt(coordinates[1]!) }
            : null,
        relativeTo: relativeToObject ? relativeToObject : null,
        between: betweenObject ? betweenObject : null,
    };
});

const getLocationCoordinates = (
    location: string,
): { x: number; y: number } | null => {
    const instruction = instructions.find(
        (instr: (typeof instructions)[0]) => instr.location === location,
    );
    let coordinates = { x: 0, y: 0 };
    if (instruction?.coordinates) {
        coordinates = instruction.coordinates;
    } else {
        if (instruction?.relativeTo) {
            const { x, y, location: relativeLocationName } = instruction.relativeTo;
            const relativeCoordinates = getLocationCoordinates(relativeLocationName);
            if (relativeCoordinates) {
                coordinates = {
                    x: relativeCoordinates.x + x!,
                    y: relativeCoordinates.y + y!,
                };
            }
        } else if (instruction?.between) {
            const { location1, location2 } = instruction.between;
            const coordinates1 = getLocationCoordinates(location1!);
            const coordinates2 = getLocationCoordinates(location2!);
            if (coordinates1 && coordinates2) {
                coordinates = {
                    x: (coordinates1.x + coordinates2.x) / 2,
                    y: (coordinates1.y + coordinates2.y) / 2,
                };
            }
        }
    }
    // console.log(`Coordinates for location ${location}:`, coordinates);
    return coordinates;
};

console.log("SHOVEL location:", getLocationCoordinates("SHOVEL"));
