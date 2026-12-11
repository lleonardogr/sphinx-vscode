## In short

`Split(' ')` cuts at every space, so extra spaces leave empty pieces; add `StringSplitOptions.RemoveEmptyEntries` to drop them. `string.Join(separator, items)` does the reverse. `Trim()` removes spaces at the start and the end. The slides follow one messy line.

`Contains`, `StartsWith`, `EndsWith` and `IndexOf` (the position, or `-1`) search a string. A **range** `s[a..b]` takes indexes `a` up to `b - 1`; `s[..3]` is the first three characters and `s[3..]` the rest. `Replace(old, new)` swaps every occurrence.

<!-- readings -->

![Splitting "  ana  bia carla " at each space leaves empty pieces, RemoveEmptyEntries drops them, and string.Join glues ana, bia, carla with commas](split-join-steps.svg)

## 1. Split, Join and Trim

```csharp
string line = "  ana  bia carla ";
Console.WriteLine(line.Split(' ').Length);
string[] names = line.Split(' ', StringSplitOptions.RemoveEmptyEntries);
Console.WriteLine(names.Length);
Console.WriteLine(string.Join(", ", names));
Console.WriteLine($"[{line.Trim()}]");
```

🧪 **Try it:** split `"a,b,,c"` at the commas, with and without `RemoveEmptyEntries`. Then join `names` with `" | "`.

## Practice

- Initials
- Title Case
