# Frequência de palavras (Dictionary)

Um **mapa** liga chaves a valores, como um dicionário liga palavras a definições. Use um para contar quantas vezes cada palavra aparece.

As palavras são separadas por um espaço. Ignore maiúsculas e minúsculas.

**Entrada**

Uma linha de palavras.

**Saída**

Cada palavra diferente com a sua contagem, em **ordem alfabética**, uma por linha:

```
and: 1
cat: 1
the: 2
```

**O que você precisa saber**

- Um `Dictionary<string, int>` liga cada chave a um valor (o `HashMap` do Java); um `SortedDictionary<string, int>` mantém as chaves ordenadas (o `TreeMap` do Java).
- `counts[chave] = valor` adiciona ou substitui; `counts.GetValueOrDefault(chave)` lê, ou dá `0` quando a chave não está lá.
- `foreach (var (chave, valor) in counts)` percorre os pares.
