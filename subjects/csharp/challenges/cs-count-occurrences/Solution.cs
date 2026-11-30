int n = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}
int target = int.Parse(Console.ReadLine());
int count = 0;
foreach (int number in numbers)
{
    if (number == target)
    {
        count++;
    }
}
Console.WriteLine(count);
