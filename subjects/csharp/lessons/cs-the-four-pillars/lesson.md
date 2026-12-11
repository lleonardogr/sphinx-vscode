## In short

Keep the data `private` and offer methods that enforce the rules: a bank account's balance can't go negative because the only way to change it is `Withdraw`, which checks. A property with a public `get` and no public `set` lets others read without changing.

<!-- readings -->

## 1. Encapsulation

```csharp
var account = new Account();
Console.WriteLine(account.Deposit(100));
Console.WriteLine(account.Withdraw(250));
Console.WriteLine(account.Balance);

class Account
{
    public int Balance { get; private set; }

    public bool Deposit(int amount)
    {
        if (amount <= 0) return false;
        Balance += amount;
        return true;
    }

    public bool Withdraw(int amount)
    {
        if (amount > Balance) return false;
        Balance -= amount;
        return true;
    }
}
```

🧪 **Try it:** try `account.Balance = 1000;` and read the error: only the class can set it.

### Try a new case

A seat reservation must keep its previous state when a request exceeds capacity. Predict the two outputs. Add a check that also rejects a negative request.

```csharp
var seats = new Seats();
seats.Reserve(4);
Console.WriteLine(seats.Remaining);
seats.Reserve(-1);
Console.WriteLine(seats.Remaining);

class Seats {
    public int Remaining { get; private set; } = 3;
    public void Reserve(int n) {
        if (n <= Remaining) Remaining -= n;
    }
}
```

## Practice

- Bank Account (Encapsulation)
