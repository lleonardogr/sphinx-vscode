using System.Text.RegularExpressions;

int n = int.Parse(Console.ReadLine());
var lines = Enumerable.Range(0, n).Select(_ => Console.ReadLine()).ToList();
var index = lines
    .SelectMany((line, i) => Regex.Split(line.ToLower(), "[^a-z]+")
        .Where(word => word != "")
        .Select(word => (Word: word, Line: i + 1)))
    .GroupBy(e => e.Word)
    .OrderBy(g => g.Key, StringComparer.Ordinal)
    .Select(g => $"{g.Key}: {string.Join(", ", g.Select(e => e.Line).Distinct())}");
Console.WriteLine(string.Join("\n", index));
