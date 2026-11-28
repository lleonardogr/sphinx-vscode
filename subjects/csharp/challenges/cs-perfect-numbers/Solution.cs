int t = int.Parse(Console.ReadLine());
for (int i = 0; i < t; i++)
{
    long n = long.Parse(Console.ReadLine());
    Console.WriteLine($"{n} is {Classify(n)}");
}

long SumOfDivisors(long n)
{
    if (n == 1) return 0;
    long sum = 1;
    for (long d = 2; d * d <= n; d++)
    {
        if (n % d == 0)
        {
            sum += d;
            long pair = n / d;
            if (pair != d) sum += pair;
        }
    }
    return sum;
}

string Classify(long n)
{
    long sum = SumOfDivisors(n);
    if (sum == n) return "perfect";
    return sum > n ? "abundant" : "deficient";
}
