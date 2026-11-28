# Insufficient Funds (Custom Exception)

Programs can define **their own exceptions** to describe problems in their own terms. Create `InsufficientFundsException` and make `Account.Withdraw` throw it when the account doesn't have enough money. The balance must not change when it fails.

The exception's message is:

```
Insufficient funds: balance 70, requested 80
```

Commands: `deposit X` prints `Deposited X`, `balance` prints `Balance: B`, and `withdraw X` prints `Withdrew X` or `Error:` followed by the exception's message.

**Input**

- Line 1: `n`, the number of commands
- Then `n` commands (amounts are 0 or more)

**Output**

One line per command.

**Things to know**

- Your own exception is a class that inherits from `Exception`; its constructor passes the message up with `: base(message)`.
- `throw new InsufficientFundsException(balance, amount);` stops `Withdraw` before the balance changes.
- C# has no checked exceptions: there is no `throws` in the method's signature (Java needs one).
