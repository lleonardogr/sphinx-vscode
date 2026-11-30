# GCD and LCM

The **greatest common divisor** (GCD) of two numbers is the biggest number that divides both. The **least common multiple** (LCM) is the smallest number that both divide. For `12` and `18`, the GCD is `6` and the LCM is `36`.

Write two methods, and make `Lcm` **use** `Gcd`:

```csharp
int Gcd(int a, int b)
long Lcm(int a, int b)
```

**Input**

- Line 1: `t`, the number of pairs
- Then `t` lines with two positive integers `a b` (up to 2,147,483,647)

**Output**

For each pair: `GCD = 6, LCM = 36`

**Things to know**

- Euclid's algorithm: the GCD of `a` and `b` is the GCD of `b` and `a % b`, and the GCD of `a` and `0` is `a`.
- `a × b = GCD × LCM`, so `LCM = a / GCD × b`. Dividing first keeps the numbers smaller.
- Two `int`s near 2 billion multiply past the `int` limit: `(long)a` makes the calculation use `long`.
- One method calling another is how bigger programs are built from small pieces.
