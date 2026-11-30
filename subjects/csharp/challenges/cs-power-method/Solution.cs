string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int b = int.Parse(parts[0]);
int exponent = int.Parse(parts[1]);
Console.WriteLine($"{b}^{exponent} = {Power(b, exponent)}");

long Power(int b, int exponent)
{
    long result = 1;
    for (int i = 0; i < exponent; i++)
    {
        result *= b;
    }
    return result;
}
