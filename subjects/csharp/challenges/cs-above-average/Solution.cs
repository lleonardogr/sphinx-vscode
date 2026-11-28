int n = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}
int sum = 0;
foreach (int number in numbers)
{
    sum += number;
}
double average = (double)sum / n;
int above = 0;
foreach (int number in numbers)
{
    if (number > average)
    {
        above++;
    }
}
Console.WriteLine($"Average: {average:F2}");
Console.WriteLine($"Above average: {above}");
