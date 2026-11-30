## In short

`GroupBy(key)` splits a sequence into groups, like `GROUP BY` in SQL: each group has a `Key` and is itself a sequence of its elements, in their original order. `ToLookup` does the same at once and can be indexed: `lookup[key]`. `SelectMany` turns each element into a sequence and flattens them all; `ToDictionary` builds a dictionary.

```csharp
string[] words = { "cat", "a", "house", "dog", "mouse" };
foreach (var g in words.GroupBy(w => w.Length).OrderBy(g => g.Key))
{
    Console.WriteLine($"{g.Key}: {string.Join(", ", g)}");   // 1: a  3: cat, dog  5: house, mouse
}
var passed = new[] { 72, 45, 60 }.ToLookup(s => s >= 60);
Console.WriteLine(passed[true].Count());                     // 2
var letters = words.SelectMany(w => w).Distinct().Count();   // different letters
```

**Watch out:** groups come out in the order their keys first appear; sort them if you need another order.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `Collectors.groupingBy(String::length)` | `GroupBy(w => w.Length)` |
| `Collectors.partitioningBy(s -> s >= 60)` | `ToLookup(s => s >= 60)` |
| `flatMap(…)` | `SelectMany(…)` |
| `Collectors.toMap(k, v)` | `ToDictionary(k, v)` |
| `groupingBy(…, Collectors.counting())` | `GroupBy(…).Select(g => (g.Key, g.Count()))` |
