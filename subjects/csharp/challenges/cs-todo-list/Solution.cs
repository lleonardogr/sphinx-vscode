var items = new List<string>();
int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    switch (p[0])
    {
        case "add":
            items.Add(p[1]);
            break;
        case "remove":
            Console.WriteLine(items.Remove(p[1]) ? $"Removed {p[1]}" : $"{p[1]} not found");
            break;
        case "count":
            Console.WriteLine($"Items: {items.Count}");
            break;
        default:
            Console.WriteLine(items.Count == 0 ? "(empty)" : string.Join(", ", items));
            break;
    }
}
