int n = int.Parse(Console.ReadLine());
long factorial = 1;
for (int i = 2; i <= n; i++)
{
    if (factorial > long.MaxValue / i)
    {
        Console.WriteLine("Too big for a long");
        return;
    }
    factorial *= i;
}
Console.WriteLine(factorial);
