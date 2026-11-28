# Factorial

The factorial of `n` (written `n!`) is the product of all whole numbers from 1 to `n`:

```
5! = 1 × 2 × 3 × 4 × 5 = 120
```

By definition, `0! = 1`.

**Input**

An integer `n` (0 ≤ n ≤ 20).

**Output**

The value of `n!`.

**Things to know**

- An `int` holds up to about 2 billion; a `long` up to about 9.2 × 10¹⁸, enough for 20!.
- A product starts at `1` (not `0`), and `0!` is `1`, so a loop that doesn't run already gives the right answer.
