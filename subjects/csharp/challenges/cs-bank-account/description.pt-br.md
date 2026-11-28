# Conta bancária (encapsulamento)

**Encapsulamento** quer dizer que um objeto protege os próprios dados: o resto do código só pode mudá-los pelos métodos do objeto, que garantem as regras.

Complete a classe `BankAccount`:

- um atributo `private int balance` que começa em `0`
- `bool Deposit(int amount)`: soma o valor e retorna `true`, ou retorna `false` (sem mudar nada) se o valor for zero ou negativo
- `bool Withdraw(int amount)`: tira o valor e retorna `true`, ou retorna `false` (sem mudar nada) se o saldo não for suficiente
- uma propriedade só de leitura `int Balance` que devolve o saldo (o jeito do C# de escrever um getter)

O código de cima já está escrito. Ele lê comandos e chama os seus métodos. **Mude só a classe.**

**Entrada**

- Linha 1: a quantidade de comandos `n`
- Próximas `n` linhas: `deposit <valor>`, `withdraw <valor>` ou `balance`

**Saída**

O `main` imprime `Deposited X`, `Withdrew X`, `Insufficient funds`, `Invalid amount` ou `Balance: X` para cada comando.

**O que você precisa saber**

- Atributos `private` só podem ser mexidos pelo código da própria classe, então as regras de `Deposit` e `Withdraw` não podem ser puladas.
- Uma propriedade como `public int Balance => balance;` é lida como um atributo (`account.Balance`), mas roda código, e aqui não tem set.
- Devolva `false` **antes** de mudar qualquer coisa quando uma regra for quebrada.
