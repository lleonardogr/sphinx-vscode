int n = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}
int steps = 0;
int q = int.Parse(Console.ReadLine());
for (int i = 0; i < q; i++)
{
    int value = int.Parse(Console.ReadLine());
    steps = 0;
    int found = Search(value, 0, n - 1);
    Console.WriteLine(found >= 0 ? $"{value} found at index {found}, steps: {steps}" : $"{value} not found, steps: {steps}");
}

// The index of value between low and high, or -1, counting the steps.
int Search(int value, int low, int high)
{
    if (low > high)
    {
        return -1;
    }
    int mid = (low + high) / 2;
    steps++;
    if (numbers[mid] == value)
    {
        return mid;
    }
    return numbers[mid] < value ? Search(value, mid + 1, high) : Search(value, low, mid - 1);
}
