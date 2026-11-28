# Bank Account (Encapsulation)

**Encapsulation** means an object protects its own data: other code can only change it through the object's methods, which enforce the rules.

Complete the class `BankAccount`:

- a `private int balance` field that starts at `0`
- `bool Deposit(int amount)`: adds the amount and returns `true`, or returns `false` (changing nothing) if the amount is zero or negative
- `bool Withdraw(int amount)`: removes the amount and returns `true`, or returns `false` (changing nothing) if the balance is too small
- a read-only property `int Balance` that returns the balance (C#'s way of writing a getter)

The code at the top is already written. It reads commands and calls your methods. **Only change the class.**

**Input**

- Line 1: the number of commands `n`
- Next `n` lines: `deposit <amount>`, `withdraw <amount>` or `balance`

**Output**

`main` prints `Deposited X`, `Withdrew X`, `Insufficient funds`, `Invalid amount` or `Balance: X` for each command.

**Things to know**

- `private` fields can only be touched by the class's own code, so the rules in `Deposit` and `Withdraw` can't be skipped.
- A property like `public int Balance => balance;` reads like a field (`account.Balance`) but runs code, and has no setter here.
- Return `false` **before** changing anything when a rule is broken.
