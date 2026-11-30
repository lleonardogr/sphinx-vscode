long[] memo = new long[91];
int n = int.Parse(Console.ReadLine());
Console.WriteLine($"F({n}) = {Fib(n)}");

long Fib(int n)
{
    if (n < 2)
    {
        return n;
    }
    if (memo[n] == 0)
    {
        memo[n] = Fib(n - 1) + Fib(n - 2);
    }
    return memo[n];
}
