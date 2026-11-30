long n = long.Parse(Console.ReadLine());
Console.WriteLine($"Digit sum: {DigitSum(n)}");
Console.WriteLine($"Digital root: {DigitalRoot(n)}");

int DigitSum(long n)
{
    if (n < 10)
    {
        return (int)n;
    }
    return (int)(n % 10) + DigitSum(n / 10);
}

int DigitalRoot(long n)
{
    if (n < 10)
    {
        return (int)n;
    }
    return DigitalRoot(DigitSum(n));
}
