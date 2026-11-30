## In short

A **`Dictionary<K, V>`** connects each **key** to a **value**, like a phone book connects names to numbers. `d[key] = value` adds or replaces; `d[key]` reads (and throws if the key is missing); `TryGetValue` and `GetValueOrDefault` read safely.

```csharp
var counts = new Dictionary<string, int>();
foreach (string w in "a b a c a".Split(' '))
{
    counts[w] = counts.GetValueOrDefault(w) + 1;
}
Console.WriteLine(counts["a"]);                  // 3
if (counts.TryGetValue("z", out int n)) Console.WriteLine(n);
foreach (var (word, count) in counts)
{
    Console.WriteLine($"{word}: {count}");
}
```

A **`SortedDictionary`** keeps its keys in order.

**Watch out:** a plain `Dictionary` promises no order when you loop over it.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `Map<String, Integer> m = new HashMap<>();` | `var m = new Dictionary<string, int>();` |
| `m.put(k, v)` / `m.get(k)` | `m[k] = v` / `m[k]` |
| `m.getOrDefault(k, 0)` | `m.GetValueOrDefault(k)` |
| `m.merge(k, 1, Integer::sum)` | `m[k] = m.GetValueOrDefault(k) + 1` |
| `TreeMap` | `SortedDictionary` |
| `for (var e : m.entrySet())` | `foreach (var (key, value) in m)` |
