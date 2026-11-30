string[] words = Console.ReadLine().ToLower().Split(' ');
var seen = new HashSet<string>();
string firstRepeat = null;
foreach (string word in words)
{
    if (!seen.Add(word) && firstRepeat == null)
    {
        firstRepeat = word;
    }
}
Console.WriteLine($"Unique words: {seen.Count}");
Console.WriteLine(firstRepeat == null ? "No repeats" : $"First repeat: {firstRepeat}");
