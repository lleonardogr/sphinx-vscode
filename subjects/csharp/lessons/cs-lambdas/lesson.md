## In short

A **lambda** is a small unnamed function you can pass around like a value: `x => x * x` takes `x` and returns its square. Methods that need "how" take one: `Sort` takes how to compare, `OrderBy` takes what to sort by. `Func<int, int>` is the type of a function from `int` to `int`; `Action<string>` returns nothing.

```csharp
Func<int, int> square = x => x * x;
Console.WriteLine(square(7));                 // 49
var people = new List<(string Name, int Age)> { ("ana", 19), ("bruno", 17), ("di", 17) };
people.Sort((a, b) => a.Age.CompareTo(b.Age));
foreach (var p in people.OrderByDescending(p => p.Name.Length).ThenBy(p => p.Name))
{
    Console.WriteLine(p.Name);                // bruno, ana, di
}
```

A comparison returns a negative number when `a` goes first, zero when tied, a positive number otherwise.

**Watch out:** `OrderBy` returns a new sorted sequence; `Sort` changes the list itself.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `x -> x * x` | `x => x * x` |
| `Function<Integer, Integer>`, `Consumer<String>`, `Predicate<T>` | `Func<int, int>`, `Action<string>`, `Func<T, bool>` |
| `Comparator.comparing(P::age).thenComparing(P::name)` | `.OrderBy(p => p.Age).ThenBy(p => p.Name)` |
| `String::length` (method reference) | `s => s.Length`, or a method group like `int.Parse` |
