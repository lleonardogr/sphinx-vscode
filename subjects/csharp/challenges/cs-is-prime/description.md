# Prime Numbers (Method)

Complete the method `IsPrime(int n)` so that it returns `true` when `n` is a prime number and `false` otherwise.

A **prime number** is greater than 1 and divisible only by 1 and itself (2, 3, 5, 7, 11, …).

The code that reads the input is already written: it reads several numbers and calls your method for each one. **Only change `IsPrime`.**

**Input**

- Line 1: how many numbers follow, `t`
- Line 2: `t` integers

**Output**

For each number, `<n> is prime` or `<n> is not prime`.

**Things to know**

- A method can have several `return`s: the first one reached ends it.
- If `n` has a divisor, it has one no bigger than its square root, so `d * d <= n` is enough.
- `bool` methods are often named like a question: `IsPrime`, `HasDigit`.
