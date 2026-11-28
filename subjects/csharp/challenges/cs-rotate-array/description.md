# Rotate an Array

Rotate an array `k` steps to the **right**: every element moves `k` places forward, and the ones that fall off the end come back at the start.

Rotating `1 2 3 4 5` by `2` gives `4 5 1 2 3`.

**Input**

- Line 1: `n k` (1 ≤ n ≤ 1000, 0 ≤ k ≤ 1,000,000,000)
- Line 2: `n` integers

**Output**

The rotated array, with one space between numbers.

**Things to know**

- `%` wraps positions around: `(i + k) % n` is always between `0` and `n - 1`.
- Reduce `k` first with `k % n`: rotating by a billion is the same as rotating by the remainder.
- `string.Join(" ", array)` turns an array into one line.
