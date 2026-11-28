int t = int.Parse(Console.ReadLine());
for (int i = 0; i < t; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    try
    {
        if (p.Length != 3)
        {
            throw new CalculatorException("expected number operator number");
        }
        int a, b;
        try
        {
            a = int.Parse(p[0]);
            b = int.Parse(p[2]);
        }
        catch (Exception e) when (e is FormatException or OverflowException)
        {
            throw new CalculatorException("not a number");
        }
        Console.WriteLine($"{a} {p[1]} {b} = {Calculate(a, p[1], b)}");
    }
    catch (CalculatorException e)
    {
        Console.WriteLine($"Error: {e.Message}");
    }
}

int Calculate(int a, string op, int b)
{
    try
    {
        return op switch
        {
            "+" => checked(a + b),
            "-" => checked(a - b),
            "*" => checked(a * b),
            "/" => a / b,
            "%" => a % b,
            _ => throw new CalculatorException($"unknown operator {op}"),
        };
    }
    catch (DivideByZeroException)
    {
        throw new CalculatorException("division by zero");
    }
    catch (OverflowException)
    {
        throw new CalculatorException("overflow");
    }
}

class CalculatorException : Exception
{
    public CalculatorException(string message) : base(message) { }
}
