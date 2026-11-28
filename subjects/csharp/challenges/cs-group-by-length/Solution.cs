string[] items = Console.ReadLine().Trim().Split(' ');
var lines = items
    .GroupBy(w => w.Length)
    .OrderBy(g => g.Key)
    .Select(g => $"{g.Key}: {string.Join(", ", g)}");
Console.WriteLine(string.Join("\n", lines));
