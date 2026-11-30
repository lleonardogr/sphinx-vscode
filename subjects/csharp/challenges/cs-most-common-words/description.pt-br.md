# Palavras mais comuns

Encontre as `k` palavras que mais aparecem em um texto. Uma **palavra** é uma sequência de letras: todo o resto (espaços, pontuação, dígitos, apóstrofos) separa palavras. Maiúsculas e minúsculas contam como a mesma palavra, e as palavras são impressas em minúsculas.

Ordene pela **contagem, da maior para a menor**. Palavras com a mesma contagem ficam em **ordem alfabética**.

Para `k = 2` e `The cat and the hat. The END, and the cat!`:

```
the: 4
and: 2
```

(`and` e `cat` aparecem duas vezes; `and` vem primeiro na ordem alfabética.)

**Entrada**

- Linha 1: `k` (1 ≤ k ≤ 100)
- Linha 2: o texto, com pelo menos uma letra

**Saída**

`word: count` para as `k` primeiras palavras, ou para todas se houver menos que `k`.

**O que você precisa saber**

- `Regex.Split(texto, "[^a-z]+")` (`using System.Text.RegularExpressions;`) corta em cada sequência de caracteres que não são letras minúsculas.
- `new List<KeyValuePair<string, int>>(counts)` copia os pares de um dicionário para uma lista que dá para ordenar.
- `list.Sort((a, b) => …)` recebe uma comparação que devolve um número negativo quando `a` vem antes: compare as contagens ao contrário, depois as palavras.
