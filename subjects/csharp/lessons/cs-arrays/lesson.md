## In short

`int[] a = { 4, 8, 15 };` creates an array with those values; `new int[5]` creates five zeros (`false` for `bool`, `null` for `string`). The size never changes. Indexes go from `0` to `Length - 1`; anything else throws an `IndexOutOfRangeException`.

`for (int i = 0; i < a.Length; i++)` gives you each index, so you can also look at neighbours or write back. `foreach (int x in a)` gives just the values, read-only. Running totals, maximums and counts all follow the same shape: a variable before the loop, updated inside it.

<!-- readings -->

## 1. Creating and indexing

```csharp
int[] a = { 4, 8, 15 };
int[] zeros = new int[5];
a[1] = 42;
Console.WriteLine($"{a[0]} {a[1]} {a[^1]} (length {a.Length})");
Console.WriteLine(string.Join(", ", zeros));
string[] names = new string[2];
Console.WriteLine(names[0] == null);
```

🧪 **Try it:** read `a[3]` and read the exception. Then create a `bool[3]` and print it with `string.Join`.

## Practice

- Array Sum
- Largest and Smallest
- Count Occurrences
- Above Average (foreach)
