## In short

A **`List<T>`** is an array that grows and shrinks: `Add`, `Insert`, `Remove`, `RemoveAt`, `Contains`, `Count` and `list[i]`. A **`HashSet<T>`** keeps each value at most once and answers "is it there?" very fast; `Add` returns `false` for a repeat.

```csharp
var tasks = new List<string> { "wash", "cook" };
tasks.Add("read");
tasks.Remove("wash");
Console.WriteLine($"{tasks.Count}: {string.Join(", ", tasks)}");   // 2: cook, read
var seen = new HashSet<string>();
Console.WriteLine(seen.Add("hi"));   // True
Console.WriteLine(seen.Add("hi"));   // False: already there
```

The `<T>` says what the collection holds: `List<int>`, `HashSet<string>`.

**Watch out:** a `HashSet` doesn't keep the order you added things in.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `List<Integer> a = new ArrayList<>();` | `var a = new List<int>();` |
| `a.size()`, `a.get(i)`, `a.set(i, x)` | `a.Count`, `a[i]`, `a[i] = x` |
| `a.remove(i)` (by index) / `a.remove(x)` | `a.RemoveAt(i)` / `a.Remove(x)` |
| `Set<String> s = new HashSet<>();` | `var s = new HashSet<string>();` |
| `LinkedHashSet` (keeps the order) | no twin: a `HashSet` plus a `List` |
