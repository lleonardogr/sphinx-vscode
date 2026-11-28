# Perfect Numbers

The **proper divisors** of a number are all its divisors except the number itself. The proper divisors of `12` are `1, 2, 3, 4, 6`, which add up to `16`. Compare that sum with the number:

| Sum of proper divisors | The number is |
|------------------------|---------------|
| equal to the number (`6 = 1 + 2 + 3`) | `perfect` |
| bigger than the number (`12 < 16`) | `abundant` |
| smaller than the number (`8 > 1 + 2 + 4`) | `deficient` |

Write two methods, and let `Classify` call `SumOfDivisors`:

```csharp
long SumOfDivisors(long n)
string Classify(long n)
```

**Input**

- Line 1: `t`, the number of values
- Then `t` lines with a number `n` (1 ≤ n ≤ 10¹²)

**Output**

`12 is abundant` for each value.

**Things to know**

- Divisors come in pairs: if `d` divides `n`, so does `n / d`. Stopping at `d * d <= n` finds every pair, so the loop runs about a million times instead of a trillion.
- Use `long` for `n`, the divisors and the sum.
- Splitting the work in two methods keeps each one short: one adds, the other decides.
