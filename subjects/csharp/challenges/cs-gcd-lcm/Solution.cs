int t = int.Parse(Console.ReadLine());
for (int i = 0; i < t; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    int a = int.Parse(p[0]);
    int b = int.Parse(p[1]);
    Console.WriteLine($"GCD = {Gcd(a, b)}, LCM = {Lcm(a, b)}");
}

int Gcd(int a, int b)
{
    while (b != 0)
    {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long Lcm(int a, int b)
{
    return (long)a / Gcd(a, b) * b;
}
