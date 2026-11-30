# Largest and Smallest

Read `n` numbers into an array and print the largest and the smallest.

**Input**

- Line 1: an integer `n`, the number of elements (1 ≤ n ≤ 100)
- Line 2: `n` integers separated by spaces

**Output**

```
Max: <largest>
Min: <smallest>
```

**Things to know**

- Start the largest and the smallest with the first element, so negative numbers work.
- Two separate `if`s: one number can't be a new max and a new min at once, except the first.
- No `Sort`, `Max` or `Min` here: the loop is the exercise.
