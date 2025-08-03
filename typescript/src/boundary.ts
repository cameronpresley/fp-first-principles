import { input } from "@inquirer/prompts";

export async function getInput(message: string): Promise<string> {
  const choice = await input({ message });
  return choice;
}
