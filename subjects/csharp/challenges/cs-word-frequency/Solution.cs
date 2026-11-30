string[] words = Console.ReadLine().ToLower().Split(' ');
var counts = new SortedDictionary<string, int>();
foreach (string word in words)
{
    counts[word] = counts.GetValueOrDefault(word) + 1;
}
foreach (var (word, count) in counts)
{
    Console.WriteLine($"{word}: {count}");
}
