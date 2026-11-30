# LINQ Statistics

LINQ comes with ready-made calculations for numbers. Read a list of numbers and print some statistics about them.

**Solve it without `for`, `foreach` or `while` loops.**

**Input**

One line of integers separated by single spaces.

**Output**

```
Count: 6
Sum: 108
Min: 4
Max: 42
Average: 18.00
```

The average has **two** decimal places.

**Things to know**

- `Sum()`, `Min()`, `Max()`, `Average()` and `Count()` are ready-made LINQ methods (Java's `summaryStatistics()` does them all at once).
- `ToList()` runs the query once and keeps the numbers, so the five calculations don't parse the text five times.
- LINQ's `Sum` of `int`s throws an `OverflowException` if the total passes the `int` limit: `Sum(n => (long)n)` adds them as `long`s.
- A `decimal` average prints `18.125` as `18.13`, rounding the half up as the expected output does; a `double` might print `18.12`.
