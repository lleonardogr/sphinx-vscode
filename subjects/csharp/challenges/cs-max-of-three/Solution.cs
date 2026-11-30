int t = int.Parse(Console.ReadLine());
for (int i = 0; i < t; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    Console.WriteLine($"Max: {Max(int.Parse(p[0]), int.Parse(p[1]), int.Parse(p[2]))}");
}

int Max(int a, int b, int c)
{
    int biggest = a;
    if (b > biggest) biggest = b;
    if (c > biggest) biggest = c;
    return biggest;
}
