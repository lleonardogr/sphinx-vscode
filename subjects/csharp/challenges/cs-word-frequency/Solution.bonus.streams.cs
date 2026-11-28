string[] words = Console.ReadLine().ToLower().Split(' ');
var counts = new SortedDictionary<string, int>(words.GroupBy(w => w).ToDictionary(g => g.Key, g => g.Count()));
Console.WriteLine(string.Join("\n", counts.Select(pair => $"{pair.Key}: {pair.Value}")));
