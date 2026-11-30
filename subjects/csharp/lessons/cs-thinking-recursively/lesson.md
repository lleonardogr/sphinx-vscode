## In short

A **recursive** method solves a problem by calling **itself** on a smaller version of it. Every recursive method needs a **base case**, small enough to answer directly, and a **recursive case** that moves toward it.

```csharp
Console.WriteLine(Factorial(5));          // 120
Console.WriteLine(IsPalindrome("level")); // True

long Factorial(int n)
{
    if (n <= 1) return 1;                 // base case
    return n * Factorial(n - 1);          // smaller problem
}

bool IsPalindrome(string s) =>
    s.Length <= 1 || (s[0] == s[^1] && IsPalindrome(s[1..^1]));
```

Each call waits on the **call stack** until the call below it returns.

**Watch out:** without a base case, or with a call that doesn't get smaller, the stack overflows and the program crashes.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `long factorial(int n)` before `main` | `long Factorial(int n)` as a local function |
| `s.substring(1, s.length() - 1)` | `s[1..^1]` |
| `StackOverflowError` | `StackOverflowException` (it can't be caught: the process ends) |
| overloads for an extra parameter | an optional parameter: `long Factorial(int n, long acc = 1)` |
