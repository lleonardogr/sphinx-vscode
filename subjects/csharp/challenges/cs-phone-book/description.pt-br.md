# Agenda telefônica (SortedDictionary)

Mantenha uma agenda que sempre lista os nomes em **ordem alfabética**. Leia comandos e responda cada um:

| Comando | Imprime |
|---------|---------|
| `add NAME NUMBER` | `Added NAME`, ou `Updated NAME` se o nome já estava lá (o número é trocado) |
| `find NAME` | `NAME: NUMBER`, ou `NAME not found` |
| `remove NAME` | `Removed NAME`, ou `NAME not found` |
| `list` | uma linha `NAME: NUMBER` por contato, ordenada pelo nome, ou `Phone book is empty` |

**Entrada**

- Linha 1: `n`, o número de comandos
- Depois, `n` comandos. Nomes e números não têm espaços.

**Saída**

Uma resposta por comando (várias linhas no `list`).

**O que você precisa saber**

- O `SortedDictionary` (o `TreeMap` do Java) mantém as chaves em ordem, então um `foreach` lista em ordem alfabética.
- `TryGetValue(name, out string number)` acha um valor sem procurar duas vezes.
- `Remove(chave)` devolve `true` quando removeu algo.
