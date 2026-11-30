int n = int.Parse(Console.ReadLine());
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}

// TODO: print the average and how many numbers are above it, using foreach
