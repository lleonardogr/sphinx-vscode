int n = int.Parse(Console.ReadLine());
Console.WriteLine($"{n}! = {Factorial(n)}");

// The product so far travels in acc, so nothing is left to do after the recursive call.
long Factorial(int n, long acc = 1)
{
    if (n <= 1)
    {
        return acc;
    }
    return Factorial(n - 1, acc * n);
}
