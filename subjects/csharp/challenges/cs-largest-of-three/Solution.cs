string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
int a = int.Parse(parts[0]);
int b = int.Parse(parts[1]);
int c = int.Parse(parts[2]);
int largest = a;
if (b > largest)
{
    largest = b;
}
if (c > largest)
{
    largest = c;
}
Console.WriteLine(largest);
