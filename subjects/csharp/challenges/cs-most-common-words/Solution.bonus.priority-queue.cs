using System.Text.RegularExpressions;

int k = int.Parse(Console.ReadLine());
string text = Console.ReadLine();
var counts = new Dictionary<string, int>();
foreach (string word in Regex.Split(text.ToLower(), "[^a-z]+"))
{
    if (word != "") counts[word] = counts.GetValueOrDefault(word) + 1;
}
// A heap of at most k words, with the weakest on top, so it is the one pushed out.
var weakestFirst = Comparer<(int Count, string Word)>.Create((a, b) =>
    a.Count != b.Count ? a.Count.CompareTo(b.Count) : string.CompareOrdinal(b.Word, a.Word));
var top = new PriorityQueue<string, (int Count, string Word)>(weakestFirst);
foreach (var (word, count) in counts)
{
    top.Enqueue(word, (count, word));
    if (top.Count > k)
    {
        top.Dequeue();
    }
}
var best = new Stack<string>();
while (top.Count > 0)
{
    best.Push(top.Dequeue());
}
foreach (string word in best)
{
    Console.WriteLine($"{word}: {counts[word]}");
}
