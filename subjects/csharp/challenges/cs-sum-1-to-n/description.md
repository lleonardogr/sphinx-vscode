# Sum from 1 to N

Add up all the whole numbers from 1 to `n`. For example, for `n = 5` the answer is `1 + 2 + 3 + 4 + 5 = 15`. Use a loop that keeps a running total.

**Input**

An integer `n` (1 ≤ n ≤ 10000).

**Output**

The sum.

**Things to know**

- A **running total** starts at `0` before the loop, and each round adds to it: `sum += i;`.
- Print it **after** the loop, once it holds the whole sum.
