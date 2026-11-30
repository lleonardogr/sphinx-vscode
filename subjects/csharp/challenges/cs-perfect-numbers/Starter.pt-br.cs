int t = int.Parse(Console.ReadLine());
for (int i = 0; i < t; i++)
{
    long n = long.Parse(Console.ReadLine());
    Console.WriteLine($"{n} is {Classify(n)}");
}

long SumOfDivisors(long n)
{
    // TODO: some os divisores próprios de n
    return 0;
}

string Classify(long n)
{
    // TODO: devolva perfect, abundant ou deficient, usando SumOfDivisors
    return "";
}
