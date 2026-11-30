# Power (Method)

Write a method `long Power(int b, int exponent)` that returns `b` raised to `exponent` (b<sup>exponent</sup>) as a `long`, **using a loop**.

For example, `Power(2, 10)` returns `1024`, and anything raised to `0` is `1`.

**Input**

Two integers: `base` and `exponent` (0 ≤ exponent ≤ 60, and the result always fits in a `long`).

**Output**

```
<base>^<exponent> = <result>
```

**Things to know**

- `base` is a keyword in C#, so the parameter is called `b`.
- An `int` multiplied into a `long` gives a `long`: `result *= b;` keeps the big value.
- `Math.Pow` would give a `double`, which loses digits for big results; here write the loop.
