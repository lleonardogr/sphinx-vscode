string[] words = Console.ReadLine().Trim().Split(' ');
var seen = new HashSet<string>();
var unique = new List<string>();
foreach (string word in words)
{
    if (seen.Add(word))
    {
        unique.Add(word);
    }
}
Console.WriteLine($"Unique: {string.Join(" ", unique)}");
Console.WriteLine($"Removed duplicates: {words.Length - unique.Count}");
