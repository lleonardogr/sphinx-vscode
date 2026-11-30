# Fibonacci (Memoization)

In the **Fibonacci sequence**, each number is the sum of the two before it:

```
0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, …
```

So `fib(0) = 0`, `fib(1) = 1`, and `fib(n) = fib(n − 1) + fib(n − 2)`. Write `Fib` recursively, and make it fast enough for `n = 90`.

**Input**

A whole number `n` (0 ≤ n ≤ 90).

**Output**

`F(10) = 55`

**Things to know**

- Plain recursion calls `Fib(n - 2)` from two places, so the work doubles at every level.
- **Memoization**: an array declared before the method, `long[] memo = new long[91];`, keeps the answers; the method uses it because local functions can see the variables around them.
- `Fib(90)` is about 2.9 × 10¹⁸, which fits in a `long`.
