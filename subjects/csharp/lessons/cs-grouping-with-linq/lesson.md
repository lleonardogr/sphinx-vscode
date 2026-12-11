## In short

`GroupBy(key)` gives one group per key. A group is a sequence with a `Key` property, so you can count it, join it, or run another LINQ step on it: `g.Count()`, `g.Max(…)`, `string.Join(", ", g)`. The slides follow words grouped by length.

<!-- readings -->

![Grouping cat a house dog mouse by length: cat, a and house open groups 3, 1 and 5, dog and mouse join theirs, and OrderBy sorts the groups 1, 3, 5](groupby-steps.svg)

## 1. GroupBy

```csharp
string[] words = "the cat sat on the mat with a hat".Split(' ');
foreach (var g in words.GroupBy(w => w.Length).OrderBy(g => g.Key))
{
    Console.WriteLine($"{g.Key}: {string.Join(", ", g)} ({g.Count()})");
}
var counts = words.GroupBy(w => w).Where(g => g.Count() > 1).Select(g => $"{g.Key} x{g.Count()}");
Console.WriteLine(string.Join(", ", counts));
```

🧪 **Try it:** group the words by their first letter. Then build a `Dictionary<string, int>` of counts with `ToDictionary(g => g.Key, g => g.Count())`.

## Practice

- Group Words by Length
