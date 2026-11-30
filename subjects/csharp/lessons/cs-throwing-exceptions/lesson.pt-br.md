## Em resumo

Um método que não consegue fazer seu trabalho **lança**: `throw new ArgumentException("mensagem");` o interrompe e manda a exceção para cima, para quem chamou, até um `catch` tratá-la. Sua própria exceção é uma classe que herda de `Exception` e passa a mensagem para `base`.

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

**Cuidado:** lance **antes** de mudar qualquer coisa, para uma operação que falhou deixar o objeto como estava.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `throw new IllegalArgumentException("…")` | `throw new ArgumentException("…")` |
| `void withdraw(int a) throws InsufficientFundsException` | sem cláusula `throws`: o C# não tem exceções verificadas |
| `class E extends Exception { E(String m) { super(m); } }` | `class E(string m) : Exception(m);` |
| `Math.addExact(a, b)` | `checked(a + b)` |
