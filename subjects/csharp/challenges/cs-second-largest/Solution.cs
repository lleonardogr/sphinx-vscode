int n = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}
int largest = numbers[0];
int second = 0;
bool found = false;
foreach (int x in numbers)
{
    if (x > largest)
    {
        second = largest;
        largest = x;
        found = true;
    }
    else if (x < largest && (!found || x > second))
    {
        second = x;
        found = true;
    }
}
Console.WriteLine(found ? $"Second largest: {second}" : "No second largest");
