string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int b = int.Parse(parts[0]);
int exponent = int.Parse(parts[1]);
Console.WriteLine($"{b}^{exponent} = {Power(b, exponent)}");

long Power(int b, int exponent)
{
    long result = 1;
    long square = b;
    while (exponent > 0)
    {
        if (exponent % 2 == 1)
        {
            result *= square;
        }
        square *= square;
        exponent /= 2;
    }
    return result;
}
