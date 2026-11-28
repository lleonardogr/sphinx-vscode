string[] first = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int n = int.Parse(first[0]);
int k = int.Parse(first[1]) % n;
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}
Flip(numbers, 0, n - 1);
Flip(numbers, 0, k - 1);
Flip(numbers, k, n - 1);
Console.WriteLine(string.Join(" ", numbers));

void Flip(int[] a, int from, int to)
{
    while (from < to)
    {
        (a[from], a[to]) = (a[to], a[from]);
        from++;
        to--;
    }
}
