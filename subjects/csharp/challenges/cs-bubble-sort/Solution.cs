int n = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}
int pass = 0;
bool swapped = true;
while (swapped)
{
    swapped = false;
    for (int j = 0; j < n - 1; j++)
    {
        if (numbers[j] > numbers[j + 1])
        {
            (numbers[j], numbers[j + 1]) = (numbers[j + 1], numbers[j]);
            swapped = true;
        }
    }
    if (swapped)
    {
        pass++;
        Console.WriteLine($"Pass {pass}: {string.Join(" ", numbers)}");
    }
}
Console.WriteLine($"Sorted: {string.Join(" ", numbers)}");
