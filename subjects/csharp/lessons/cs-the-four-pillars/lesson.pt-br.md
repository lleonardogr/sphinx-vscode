## Em resumo

Mantenha os dados `private` e ofereça métodos que garantem as regras: o saldo de uma conta não fica negativo porque o único jeito de mudá-lo é o `Withdraw`, que confere. Uma propriedade com `get` público e sem `set` público deixa os outros lerem sem mudar.

<!-- readings -->

## 1. Encapsulamento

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

🧪 **Experimente:** tente `account.Balance = 1000;` e leia o erro: só a classe pode definir.

### Experimente outro caso

Uma reserva deve manter o número de lugares disponíveis quando o pedido excede a capacidade. Preveja as duas saídas. Acrescente uma verificação que também recuse pedidos negativos.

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

## Pratique

- Conta bancária (encapsulamento)
