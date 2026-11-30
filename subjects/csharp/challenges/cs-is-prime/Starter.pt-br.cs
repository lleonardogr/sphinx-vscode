int t = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
for (int i = 0; i < t; i++)
{
    int n = int.Parse(parts[i]);
    Console.WriteLine(n + (IsPrime(n) ? " is prime" : " is not prime"));
}

bool IsPrime(int n)
{
    // TODO: devolva true quando n for primo
    return false;
}
