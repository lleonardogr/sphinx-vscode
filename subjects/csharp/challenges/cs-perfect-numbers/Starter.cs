int t = int.Parse(Console.ReadLine());
for (int i = 0; i < t; i++)
{
    long n = long.Parse(Console.ReadLine());
    Console.WriteLine($"{n} is {Classify(n)}");
}

long SumOfDivisors(long n)
{
    // TODO: add the proper divisors of n
    return 0;
}

string Classify(long n)
{
    // TODO: return perfect, abundant or deficient, using SumOfDivisors
    return "";
}
