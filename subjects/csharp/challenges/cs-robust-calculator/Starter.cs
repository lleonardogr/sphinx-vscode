int t = int.Parse(Console.ReadLine());
for (int i = 0; i < t; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    // TODO: check the problems in the table's order and print the result or Error: message
}

class CalculatorException : Exception
{
    public CalculatorException(string message) : base(message) { }
}
