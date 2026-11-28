# Number Pyramid

Print a pyramid of numbers with `n` rows. Row `r` counts up from `1` to `r` and then back down to `1`, with one space between numbers.

For `n = 4`:

```
1
1 2 1
1 2 3 2 1
1 2 3 4 3 2 1
```

**Input**

A whole number `n` (1 ≤ n ≤ 9).

**Output**

`n` lines, as above. No line starts or ends with a space.

**Things to know**

- A loop inside another runs completely for each round of the outer one.
- `Console.Write(x)` prints without ending the line; `Console.WriteLine()` ends it.
- Put the space **before** every number except the first, so no line starts or ends with a space.
