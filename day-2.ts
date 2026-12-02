import * as fs from "node:fs";

const programInput: string = fs.readFileSync("day-2-input.txt", "utf-8");
const inputValues: string[] = [...programInput];
const waypoints: string[] = [..."roygbv"];
const start: string = "r";

const getDistanceBetweenWaypoints = (a: string, b: string): number => {
  const indexA = waypoints.indexOf(a);
  const indexB = waypoints.indexOf(b);

  if (indexA < indexB) {
    return indexB - indexA;
  } else {
    return (waypoints.length - indexA) + indexB;
  }
};

const getTotalDistance = (waypointsSequence: string[]): number => {
  let totalDistance = 0;
  let currentWaypoint = start;
  for (const nextWaypoint of waypointsSequence) {
    totalDistance += getDistanceBetweenWaypoints(currentWaypoint, nextWaypoint);
    currentWaypoint = nextWaypoint;
  }
  return totalDistance;
};

const optimizeWaypointsOrderForLongestDistance = (waypointsSequence: string[]): string[] => {
  const remaining = [...waypointsSequence];
  const optimizedSequence: string[] = [];
  let currentWaypoint = start;

  while (remaining.length > 0) {
    let bestIndex = 0;
    let bestDistance = -1;
    for (let i = 0; i < remaining.length; i++) {
      const distance = getDistanceBetweenWaypoints(currentWaypoint, remaining[i]!);
      if (distance > bestDistance) {
        bestDistance = distance;
        bestIndex = i;
      }
    }
    currentWaypoint = remaining.splice(bestIndex, 1)[0]!;
    optimizedSequence.push(currentWaypoint);
  }

  return optimizedSequence;
};

console.log(getTotalDistance(inputValues));
console.log(getTotalDistance(optimizeWaypointsOrderForLongestDistance(inputValues)));
