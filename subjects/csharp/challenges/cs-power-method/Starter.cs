string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int b = int.Parse(parts[0]);
int exponent = int.Parse(parts[1]);
Console.WriteLine($"{b}^{exponent} = {Power(b, exponent)}");

long Power(int b, int exponent)
{
    // TODO: multiply b by itself, exponent times
    return 1;
}
