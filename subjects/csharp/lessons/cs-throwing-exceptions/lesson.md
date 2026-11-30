## In short

A method that can't do its job **throws**: `throw new ArgumentException("message");` stops it and sends the exception up to whoever called, until a `catch` handles it. Your own exception is a class that inherits from `Exception` and passes its message to `base`.

```csharp
var account = new Account();
try
{
    account.Withdraw(80);
}
catch (InsufficientFundsException e)
{
    Console.WriteLine($"Error: {e.Message}");
}

class InsufficientFundsException(int balance, int requested)
    : Exception($"Insufficient funds: balance {balance}, requested {requested}");

class Account
{
    public int Balance { get; private set; } = 70;
    public void Withdraw(int amount)
    {
        if (amount > Balance) throw new InsufficientFundsException(Balance, amount);
        Balance -= amount;
    }
}
```

**Watch out:** throw **before** changing anything, so a failed operation leaves the object as it was.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `throw new IllegalArgumentException("…")` | `throw new ArgumentException("…")` |
| `void withdraw(int a) throws InsufficientFundsException` | no `throws` clause: C# has no checked exceptions |
| `class E extends Exception { E(String m) { super(m); } }` | `class E(string m) : Exception(m);` |
| `Math.addExact(a, b)` | `checked(a + b)` |
