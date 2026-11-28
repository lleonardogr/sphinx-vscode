int n = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}
int q = int.Parse(Console.ReadLine());
for (int i = 0; i < q; i++)
{
    int value = int.Parse(Console.ReadLine());
    int low = 0, high = n - 1, steps = 0, found = -1;
    while (low <= high)
    {
        int mid = (low + high) / 2;
        steps++;
        if (numbers[mid] == value)
        {
            found = mid;
            break;
        }
        else if (numbers[mid] < value)
        {
            low = mid + 1;
        }
        else
        {
            high = mid - 1;
        }
    }
    Console.WriteLine(found >= 0 ? $"{value} found at index {found}, steps: {steps}" : $"{value} not found, steps: {steps}");
}
