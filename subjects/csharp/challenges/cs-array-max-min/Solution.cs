int n = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}
int max = numbers[0];
int min = numbers[0];
foreach (int number in numbers)
{
    if (number > max)
    {
        max = number;
    }
    if (number < min)
    {
        min = number;
    }
}
Console.WriteLine($"Max: {max}");
Console.WriteLine($"Min: {min}");
