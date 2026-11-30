## In short

**LINQ** (Language-Integrated Query) processes a collection as a pipeline of steps instead of loops: *keep some* (`Where`), *transform* (`Select`), *sort* (`OrderBy`), *drop repeats* (`Distinct`), *take a few* (`Take`), then *finish* with `ToList`, `Count`, `Sum`, `Max`, `Average` or `string.Join`. It is C#'s version of Java's Stream API.

```csharp
int[] numbers = { 5, 2, 8, 3, 8, 6 };
var evens = numbers.Where(n => n % 2 == 0)       // 2 8 8 6
                   .Distinct()                   // 2 8 6
                   .OrderBy(n => n)              // 2 6 8
                   .Select(n => n * n);          // 4 36 64
Console.WriteLine(string.Join(" ", evens));
Console.WriteLine(numbers.Sum() + " " + numbers.Max() + " " + numbers.Average());
```

**Watch out:** a query runs **lazily**, each time it is used; call `ToList()` to run it once and keep the results.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `list.stream()` | nothing: LINQ works on any collection |
| `filter` / `map` | `Where` / `Select` |
| `sorted()` / `distinct()` / `limit(n)` | `Order()` / `Distinct()` / `Take(n)` |
| `mapToInt(…).sum()`, `.average().getAsDouble()` | `Sum()`, `Average()` |
| `collect(Collectors.toList())` / `.toList()` | `ToList()` |
| `Collectors.joining(", ")` | `string.Join(", ", …)` |
