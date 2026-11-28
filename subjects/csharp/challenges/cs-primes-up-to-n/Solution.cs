int n = int.Parse(Console.ReadLine());
var primes = new List<int>();
for (int k = 2; k <= n; k++)
{
    bool isPrime = true;
    for (int d = 2; d * d <= k; d++)
    {
        if (k % d == 0)
        {
            isPrime = false;
            break;
        }
    }
    if (isPrime)
    {
        primes.Add(k);
    }
}
Console.WriteLine(primes.Count == 0 ? "No primes" : string.Join(" ", primes));
Console.WriteLine($"Count: {primes.Count}");
