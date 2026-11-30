# Second Largest

Find the **second largest different value** in an array. In `4 9 2 9 7` the largest is `9` and the second largest is `7` (the second `9` doesn't count, because it is the same value).

**Input**

- Line 1: `n` (1 ≤ n ≤ 1000)
- Line 2: `n` integers

**Output**

`Second largest: 7`, or `No second largest` when every value is the same.

**Things to know**

- One pass is enough: keep the largest and the second largest seen so far.
- Values equal to the largest don't count as a second value.
- A `bool found` says whether a second value exists; without one, print `No second largest`.
