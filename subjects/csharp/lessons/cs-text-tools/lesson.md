## In short

`Split` cuts a string into an array, `string.Join` glues an array back, `Trim` removes spaces at the ends, and `Contains`, `IndexOf`, `StartsWith`, `Replace`, `ToUpper` and `ToLower` cover most needs. A **range** takes a piece: `s[1..4]` is indexes 1 to 3.

```csharp
string line = "  ana  bia carla ";
string[] names = line.Split(' ', StringSplitOptions.RemoveEmptyEntries);
Console.WriteLine(string.Join(", ", names));   // ana, bia, carla
string word = "hello";
Console.WriteLine(word[..1].ToUpper() + word[1..]);   // Hello
var sb = new StringBuilder();       // using System.Text;
for (int i = 0; i < 3; i++) sb.Append(i).Append(';');
Console.WriteLine(sb);              // 0;1;2;
```

**Watch out:** `+=` on a string copies the whole text every time; in a long loop, use a `StringBuilder`.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `s.split(" +")` (a regex) | `s.Split(' ', StringSplitOptions.RemoveEmptyEntries)` |
| `String.join(", ", list)` | `string.Join(", ", list)` |
| `s.substring(1, 4)` | `s[1..4]` or `s.Substring(1, 3)` (start, **length**) |
| `s.isEmpty()`, `s.isBlank()` | `s == ""`, `string.IsNullOrWhiteSpace(s)` |
| `StringBuilder sb = new StringBuilder();` | `var sb = new StringBuilder();` (`using System.Text;`) |
