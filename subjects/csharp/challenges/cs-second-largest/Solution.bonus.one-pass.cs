int n = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int largest = int.Parse(parts[0]);
int second = 0;
bool found = false;
for (int i = 1; i < n; i++)
{
    int x = int.Parse(parts[i]);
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
