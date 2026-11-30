# Agrupar palavras por tamanho

O `GroupBy` do LINQ divide uma sequência em grupos, como o `GROUP BY` do SQL. Agrupe palavras pelo tamanho.

**Resolva sem laços `for`, `foreach` ou `while`.**

**Entrada**

Uma linha de palavras separadas por um espaço.

**Saída**

Uma linha por tamanho, **do menor para o maior**. Cada linha tem o tamanho, `: ` e as palavras desse tamanho na ordem original, separadas por `, `. Por exemplo:

```
1: a
3: cat, dog
5: house, mouse
```

**O que você precisa saber**

- `GroupBy(chave)` dá grupos; cada grupo tem uma `Key` e é ele mesmo uma sequência dos seus elementos, na ordem original (o `Collectors.groupingBy` do Java).
- Os grupos saem na ordem em que cada chave aparece pela primeira vez: ordene com `OrderBy(g => g.Key)`.
- `string.Join("\n", linhas)` imprime várias linhas de uma vez.
