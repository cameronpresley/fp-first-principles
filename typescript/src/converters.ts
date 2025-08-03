import {
  Command,
  moveBackward,
  moveForward,
  Rover,
  turnLeft,
  turnRight,
} from "./rover";

export function roverToString(r: Rover): string {
  return `Rover is at (${r.x}, ${r.y}) facing ${r.direction}`;
}

export function stringToCommand(s: string): Command {
  switch (s?.toLowerCase().trim()) {
    case "f":
      return "MoveForward";
    case "b":
      return "MoveBackward";
    case "l":
      return "TurnLeft";
    case "r":
      return "TurnRight";
    case "q":
      return "Quit";
    default:
      return "Unknown";
  }
}

export function commandToAction(c: Command): (r: Rover) => Rover {
  switch (c) {
    case "MoveForward":
      return moveForward;
    case "MoveBackward":
      return moveBackward;
    case "TurnLeft":
      return turnLeft;
    case "TurnRight":
      return turnRight;
    case "Quit":
      return (r) => r;
    case "Unknown":
      return (r) => r;
  }
}
