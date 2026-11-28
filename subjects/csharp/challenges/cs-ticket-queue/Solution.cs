var line = new Queue<string>();
int n = int.Parse(Console.ReadLine());
for (int i = 0; i < n; i++)
{
    string[] p = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    switch (p[0])
    {
        case "arrive":
            line.Enqueue(p[1]);
            Console.WriteLine($"{p[1]} joined at position {line.Count}");
            break;
        case "serve":
            Console.WriteLine(line.TryDequeue(out string next) ? $"Serving {next}" : "No one waiting");
            break;
        case "status":
            Console.WriteLine("Waiting: " + (line.Count == 0 ? "nobody" : string.Join(", ", line)));
            break;
    }
}
