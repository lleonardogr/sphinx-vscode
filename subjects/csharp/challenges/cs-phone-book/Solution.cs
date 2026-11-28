var book = new SortedDictionary<string, string>();
int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    switch (p[0])
    {
        case "add":
            Console.WriteLine((book.ContainsKey(p[1]) ? "Updated " : "Added ") + p[1]);
            book[p[1]] = p[2];
            break;
        case "find":
            Console.WriteLine(book.TryGetValue(p[1], out string number) ? $"{p[1]}: {number}" : $"{p[1]} not found");
            break;
        case "remove":
            Console.WriteLine(book.Remove(p[1]) ? $"Removed {p[1]}" : $"{p[1]} not found");
            break;
        case "list":
            if (book.Count == 0) Console.WriteLine("Phone book is empty");
            foreach (var (name, phone) in book)
            {
                Console.WriteLine($"{name}: {phone}");
            }
            break;
    }
}
