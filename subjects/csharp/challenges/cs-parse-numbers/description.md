# Parse Numbers (FormatException)

A sensor log mixes numbers with garbage. Add up the values that are whole numbers and report the ones you had to skip.

For `12 abc 30 4.5 -7`:

```
Skipped: abc
Skipped: 4.5
Valid numbers: 3
Sum: 35
```

**Input**

One line of values separated by single spaces.

**Output**

- `Skipped: value` for each value that isn't a valid `int`, in input order
- `Valid numbers: k`
- `Sum: s` (the sum can be larger than an `int`)

**Things to know**

- `int.Parse(text)` throws a `FormatException` when the text isn't a whole number (`abc`, `4.5`), and an `OverflowException` when it is one but doesn't fit in an `int`. (Java throws `NumberFormatException` for both.)
- A `try` can have several `catch` blocks, or one with a filter: `catch (Exception e) when (e is FormatException or OverflowException)`.
- `int.TryParse` would avoid the exceptions, but this challenge is about catching them.
