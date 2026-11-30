# Multiplication Table

Read a number `n` and print its multiplication table from 1 to 10.

**Input**

An integer `n`.

**Output**

Ten lines in this format (example for `3`):

```
3 x 1 = 3
3 x 2 = 6
...
3 x 10 = 30
```

**Things to know**

- The loop variable can be used inside the body: each round, `i` holds the current multiplier.
- `$"{n} x {i} = {n * i}"` puts the values and the product into the text.
