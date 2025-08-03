import { getInput } from "./boundary";
import { roverToString, stringToCommand } from "./converters";
import { modelViewUpdate } from "./elm";
import {
  Rover,
  Command,
  moveForward,
  moveBackward,
  turnLeft,
  turnRight,
} from "./rover";

type Model = { rover: Rover; isValid: boolean };

function update(m: Model, c: Command): Model {
  switch (c) {
    case "MoveForward":
      return { rover: moveForward(m.rover), isValid: true };
    case "MoveBackward":
      return { rover: moveBackward(m.rover), isValid: true };
    case "TurnLeft":
      return { rover: turnLeft(m.rover), isValid: true };
    case "TurnRight":
      return { rover: turnRight(m.rover), isValid: true };
    case "Quit":
      return m;
    case "Unknown":
      return { ...m, isValid: false };
  }
}

async function view(m: Model): Promise<Command> {
  if (!m.isValid) {
    console.log("Choice is not valid, try again!");
  }
  console.log(roverToString(m.rover));
  const prompt =
    "Move (F)orward, Move (B)ackward, Turn (L)eft, Turn (R)ight, or (Q)uit";
  const choice = await getInput(prompt);
  return stringToCommand(choice);
}

const model: Model = {rover:{ x: 0, y: 0, direction: "North" }, isValid:true};
modelViewUpdate(model, view, update);
