using System.Text.RegularExpressions;

int k = int.Parse(Console.ReadLine());
string text = Console.ReadLine();
var counts = new Dictionary<string, int>();
foreach (string word in Regex.Split(text.ToLower(), "[^a-z]+"))
{
    if (word != "") counts[word] = counts.GetValueOrDefault(word) + 1;
}
var entries = new List<KeyValuePair<string, int>>(counts);
entries.Sort((a, b) => a.Value != b.Value ? b.Value.CompareTo(a.Value) : string.CompareOrdinal(a.Key, b.Key));
for (int i = 0; i < Math.Min(k, entries.Count); i++)
{
    Console.WriteLine($"{entries[i].Key}: {entries[i].Value}");
}
