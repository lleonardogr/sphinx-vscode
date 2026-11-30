## In short

`Fib(n) = Fib(n − 1) + Fib(n − 2)` is correct but slow: it computes the same values again and again, so the work doubles at every level. **Memoization** saves each answer the first time and reuses it, turning billions of calls into a few dozen.

```csharp
long[] memo = new long[91];
Console.WriteLine(Fib(90));     // 2880067194370816120, instantly

long Fib(int n)
{
    if (n < 2) return n;
    if (memo[n] == 0) memo[n] = Fib(n - 1) + Fib(n - 2);
    return memo[n];
}
```

The memo lives outside the method; a local function can use it because it sees the variables around it. A `Dictionary` works when the inputs aren't small numbers.

**Watch out:** the memo must be checked **before** recursing, or nothing is saved.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| a `long[] memo` field | a `long[] memo` variable the local function captures |
| `Map<Integer, Long> memo = new HashMap<>()` | `var memo = new Dictionary<int, long>()` |
| `memo.computeIfAbsent(n, …)` | `if (!memo.TryGetValue(n, out var v)) { … }` |
