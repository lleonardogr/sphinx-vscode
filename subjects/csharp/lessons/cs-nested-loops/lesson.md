## In short

A loop inside another runs **completely** for each round of the outer one. The outer loop usually picks a row and the inner one walks across it.

```csharp
for (int row = 1; row <= 3; row++)
{
    for (int col = 1; col <= row; col++)
    {
        Console.Write("*");
    }
    Console.WriteLine();     // end the row
}
// *
// **
// ***
```

`Console.Write` keeps printing on the same line; `Console.WriteLine()` ends it. The inner loop's limit can depend on the outer variable, as `col <= row` does.

**Watch out:** give the inner loop its own variable (`col`, not `row` again), and end each line **after** the inner loop.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `IO.print("*")` / `IO.println()` | `Console.Write("*")` / `Console.WriteLine()` |
| `break outer;` with a label | no labelled break: use a `bool` or `return` |
| `"%3d".formatted(x)` | `$"{x,3}"` |
