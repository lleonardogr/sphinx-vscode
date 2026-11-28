# Saldo insuficiente (exceção própria)

Programas podem definir **suas próprias exceções** para descrever problemas com as próprias palavras. Crie `InsufficientFundsException` e faça `Account.Withdraw` lançá-la quando a conta não tiver dinheiro suficiente. O saldo não pode mudar quando falhar.

A mensagem da exceção é:

```
Insufficient funds: balance 70, requested 80
```

Comandos: `deposit X` imprime `Deposited X`, `balance` imprime `Balance: B`, e `withdraw X` imprime `Withdrew X` ou `Error:` seguido da mensagem da exceção.

**Entrada**

- Linha 1: `n`, o número de comandos
- Depois, `n` comandos (os valores são 0 ou mais)

**Saída**

Uma linha por comando.

**O que você precisa saber**

- Sua própria exceção é uma classe que herda de `Exception`; o construtor passa a mensagem para cima com `: base(mensagem)`.
- `throw new InsufficientFundsException(balance, amount);` para o `Withdraw` antes de o saldo mudar.
- O C# não tem exceções verificadas: não há `throws` na assinatura do método (o Java precisa de um).
