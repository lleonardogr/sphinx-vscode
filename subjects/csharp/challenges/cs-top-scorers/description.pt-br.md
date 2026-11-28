# Os 3 maiores pontuadores

Monte um placar. Cada jogador é um `record Player(string Name, int Score)` (já declarado). Imprima os **3 primeiros** jogadores pela pontuação.

- As maiores pontuações vêm primeiro.
- Jogadores com a **mesma pontuação** ficam em ordem alfabética do nome.
- Se houver menos de 3 jogadores, imprima todos.

**Resolva sem laços `for`, `foreach` ou `while`.**

**Entrada**

Uma linha de entradas `nome:pontos` separadas por um espaço, por exemplo `ana:90 bruno:75 carla:95`.

**Saída**

```
1. carla (95)
2. ana (90)
3. bruno (75)
```

**O que você precisa saber**

- `Take(3)` fica com no máximo os 3 primeiros elementos (o `limit` do Java); com menos, fica com todos.
- `Select((elemento, índice) => …)` dá cada elemento com sua posição, contando a partir de `0`.
- `string.Join("\n", linhas)` imprime as linhas sem laço.
