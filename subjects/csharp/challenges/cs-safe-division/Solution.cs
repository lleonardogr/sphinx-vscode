int t = int.Parse(Console.ReadLine());
for (int i = 0; i < t; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    int a = int.Parse(p[0]);
    int b = int.Parse(p[1]);
    try
    {
        Console.WriteLine($"{a} / {b} = {a / b}");
    }
    catch (DivideByZeroException)
    {
        Console.WriteLine("Cannot divide by zero");
    }
}
