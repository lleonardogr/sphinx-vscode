# Números perfeitos

Os **divisores próprios** de um número são todos os divisores dele, menos o próprio número. Os divisores próprios de `12` são `1, 2, 3, 4, 6`, que somam `16`. Compare essa soma com o número:

| Soma dos divisores próprios | O número é |
|-----------------------------|------------|
| igual ao número (`6 = 1 + 2 + 3`) | `perfect` |
| maior que o número (`12 < 16`) | `abundant` |
| menor que o número (`8 > 1 + 2 + 4`) | `deficient` |

Escreva dois métodos, e faça `Classify` chamar `SumOfDivisors`:

```csharp
long SumOfDivisors(long n)
string Classify(long n)
```

**Entrada**

- Linha 1: `t`, a quantidade de valores
- Depois, `t` linhas com um número `n` (1 ≤ n ≤ 10¹²)

**Saída**

`12 is abundant` para cada valor.

**O que você precisa saber**

- Os divisores vêm em pares: se `d` divide `n`, `n / d` também divide. Parar em `d * d <= n` acha todos os pares, então o laço roda cerca de um milhão de vezes em vez de um trilhão.
- Use `long` para `n`, os divisores e a soma.
- Dividir o trabalho em dois métodos deixa cada um curto: um soma, o outro decide.
