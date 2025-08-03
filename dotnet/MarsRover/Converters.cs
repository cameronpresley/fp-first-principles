using System;

public static class Converters
{
  public static string RoverToString(Rover r)
  {
    return $"Rover is at ({r.X}, {r.Y}) facing {r.Direction}";
  }
  public static Commands StringToCommand(string s)
  {
    switch ((s ?? "").ToLower().Trim())
    {
      case "f": return Commands.MoveForward;
      case "b": return Commands.MoveBackward;
      case "l": return Commands.TurnLeft;
      case "r": return Commands.TurnRight;
      case "q": return Commands.Quit;
      default: return Commands.Unknown;
    }
  }
  public static Func<Rover, Rover> CommandToAction(Commands c)
  {
    switch (c)
    {
      case Commands.MoveForward: return Actions.MoveForward;
      case Commands.MoveBackward: return Actions.MoveBackward;
      case Commands.TurnLeft: return Actions.TurnLeft;
      case Commands.TurnRight: return Actions.TurnRight;
      case Commands.Quit: return Actions.DoNothing;
      case Commands.Unknown: return Actions.DoNothing;
      default: return Actions.DoNothing;
    }
  }
}