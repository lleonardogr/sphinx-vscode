# Recursive Digit Sum

Two recursive methods on the digits of a number:

- `DigitSum(n)`: the sum of the digits. `DigitSum(9875) = 9 + 8 + 7 + 5 = 29`.
- `DigitalRoot(n)`: sum the digits **again and again** until one digit is left. `9875 → 29 → 11 → 2`.

For `9875`:

```
Digit sum: 29
Digital root: 2
```

**Input**

A whole number `n` (0 ≤ n ≤ 10¹⁸).

**Output**

The two lines above.

**Things to know**

- `n % 10` is the last digit and `n / 10` drops it, as in the Loops unit, but now the method calls itself instead of looping.
- One recursive method can use another: `DigitalRoot(DigitSum(n))`.
- `(int)(n % 10)` turns the `long` digit into an `int`.
