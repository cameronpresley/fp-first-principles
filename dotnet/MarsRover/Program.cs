internal class Program
{
  private static void Main(string[] args)
  {
    var command = Commands.Unknown;
    var rover = new Rover(0, 0, Direction.North);
    while (command != Commands.Quit)
    {
      Console.Clear();
      Console.WriteLine(Converters.RoverToString(rover));
      const string prompt = "Move (F)orward, Move (B)ackward, Turn (L)eft, Turn (R)ight, or (Q)uit";
      Console.WriteLine(prompt);
      var input = Console.ReadLine();
      command = Converters.StringToCommand(input);
      var action = Converters.CommandToAction(command);
      rover = action(rover);
    }
  }
}