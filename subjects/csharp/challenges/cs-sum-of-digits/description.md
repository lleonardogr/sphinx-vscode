# Sum of Digits

Read a non-negative number and print the sum of its digits. For example, for `1234` the answer is `1 + 2 + 3 + 4 = 10`.

Use **math** to solve it, not text:

- `n % 10` gives the last digit (`1234 % 10` is `4`);
- `n / 10` removes the last digit (`1234 / 10` is `123`).

**Input**

An integer `n` (0 ≤ n ≤ 2,000,000,000).

**Output**

The sum of the digits of `n`.

**Things to know**

- `n % 10` is the last digit, and `n / 10` drops it.
- A `while` loop is the natural choice: you don't know in advance how many digits there are.
