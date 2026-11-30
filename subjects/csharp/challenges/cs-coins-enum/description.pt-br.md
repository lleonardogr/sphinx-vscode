# Moedas (enum)

Um **enum** é um tipo com um conjunto fixo de valores. Em C#, cada valor de um enum é um número por baixo, e você pode escolhê-lo: dê ao enum `Coin` o valor em centavos de cada moeda e depois conte um monte de moedas:

| Moeda | Centavos |
|-------|---------:|
| `PENNY` | 1 |
| `NICKEL` | 5 |
| `DIME` | 10 |
| `QUARTER` | 25 |

Para `quarter dime dime penny`:

```
PENNY x1
DIME x2
QUARTER x1
Total: 46 cents
```

**Entrada**

Uma linha com nomes de moedas separados por espaços, misturando maiúsculas e minúsculas.

**Saída**

- `Unknown coin: nome` para cada nome que não é moeda, na ordem da entrada, como foi escrito
- depois uma linha `COIN xN` para cada moeda que apareceu, na ordem do enum (`PENNY` até `QUARTER`)
- depois `Total: N cents`

**O que você precisa saber**

- `enum Coin { PENNY = 1, NICKEL = 5 }` define o número de cada valor; `(int)Coin.NICKEL` é `5`. (Os enums do Java podem ter atributos e construtores; os do C# são só números com nome.)
- `Enum.GetValues<Coin>()` lista os valores na ordem dos números.
- `Enum.TryParse` também aceitaria um número como `"5"`, então o código inicial compara os nomes, ignorando maiúsculas.
