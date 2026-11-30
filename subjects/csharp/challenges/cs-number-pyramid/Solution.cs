int n = int.Parse(Console.ReadLine());
for (int row = 1; row <= n; row++)
{
    Console.Write(1);
    for (int i = 2; i <= row; i++)
    {
        Console.Write($" {i}");
    }
    for (int i = row - 1; i >= 1; i--)
    {
        Console.Write($" {i}");
    }
    Console.WriteLine();
}
