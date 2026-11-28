string[] first = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int n = int.Parse(first[0]);
int k = int.Parse(first[1]);
string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int[] numbers = new int[n];
for (int i = 0; i < n; i++)
{
    numbers[i] = int.Parse(parts[i]);
}
int[] rotated = new int[n];
for (int i = 0; i < n; i++)
{
    rotated[(i + k % n) % n] = numbers[i];
}
Console.WriteLine(string.Join(" ", rotated));
