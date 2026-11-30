# FizzBuzz

The classic! Print the numbers from 1 to `n`, one per line, but:

- for multiples of **3**, print `Fizz` instead of the number;
- for multiples of **5**, print `Buzz`;
- for multiples of **both 3 and 5**, print `FizzBuzz`.

**Input**

An integer `n` (1 ≤ n ≤ 1000).

**Output**

`n` lines as described.

**Things to know**

- `i % 3 == 0` is true when `i` is a multiple of 3.
- Order matters in an `if … else if` chain: a multiple of 15 is also a multiple of 3, so test 15 first.
