# Safe Division (try / catch)

When something goes wrong while a program runs, C# **throws an exception**. If nothing catches it, the program stops with an error. A `try` / `catch` lets you handle the problem and keep going.

Divide pairs of whole numbers. Dividing by zero must not crash the program:

```
10 / 2 = 5
Cannot divide by zero
-9 / 4 = -2
```

**Input**

- Line 1: `t`, the number of pairs
- Then `t` lines with two integers `a b`

**Output**

`a / b = result` (integer division), or `Cannot divide by zero`.

**Things to know**

- Dividing an `int` by zero throws a `DivideByZeroException`.
- `try { … } catch (DivideByZeroException e) { … }`: if anything inside `try` throws that exception, the rest of the `try` is skipped and the `catch` block runs.
- Don't test `b == 0` here: the point is to let the exception happen and catch it.
