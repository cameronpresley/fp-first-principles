import { getInput } from "./boundary";
import { commandToAction, roverToString, stringToCommand } from "./converters";
import { Command, Rover } from "./rover";

async function main(): Promise<void> {
  let choice: Command = "Unknown";
  let r: Rover = { x: 0, y: 0, direction: "North" };
  while (choice !== "Quit") {
    console.clear();
    console.log(roverToString(r));
    const prompt =
      "Move (F)orward, Move (B)ackward, Turn (L)eft, Turn (R)ight, or (Q)uit";
    choice = stringToCommand(await getInput(prompt));
    if (choice === "Unknown") {
      console.log("Failed to process choice");
      await getInput("Press any key to continue");
      continue;
    }
    r = commandToAction(choice)(r);
  }
}

main();
