## In short

A `for` loop repeats a block a known number of times. Its header has three parts: **start** (`int i = 1`), **keep going while** (`i <= n`) and **after each round** (`i++`).

```csharp
int n = 5;
int sum = 0;
for (int i = 1; i <= n; i++)
{
    sum += i;              // a running total
}
Console.WriteLine(sum);   // 15
for (int i = 10; i > 0; i -= 3)
{
    Console.Write(i + " ");   // 10 7 4 1
}
```

A **running total** starts before the loop and grows inside it; print it after.

**Watch out:** `i < n` runs `n` times from `0`, while `i <= n` from `1`; mixing them up gives one round too many or too few.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `for (int i = 0; i < n; i++)` | `for (int i = 0; i < n; i++)` (the same) |
| `for (int x : numbers)` | `foreach (int x in numbers)` |
| `IO.print(x)` | `Console.Write(x)` |
