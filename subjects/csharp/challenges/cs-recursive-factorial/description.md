# Recursive Factorial

A **recursive** method solves a problem by calling **itself** on a smaller version of it. The factorial is the classic example:

- `0! = 1`
- `n! = n × (n − 1)!`

So `5! = 5 × 4! = 5 × 4 × 3! = … = 120`. Write `Factorial` this way, without loops.

**Input**

A whole number `n` (0 ≤ n ≤ 20).

**Output**

`5! = 120`

**Things to know**

- Every recursive method needs a **base case** that returns without calling itself; otherwise it never stops (and C# ends with a `StackOverflowException`).
- Each call works on a smaller problem: `Factorial(n - 1)` gets closer to the base case.
- Use `long`: 20! is about 2.4 × 10¹⁸.
