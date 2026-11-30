# Primeiras ocorrências (HashSet e List)

Leia uma linha de palavras e remova as repetidas, mantendo cada palavra **onde ela apareceu primeiro**. Depois diga quantas palavras foram removidas.

Para `red blue red green blue red`:

```
Unique: red blue green
Removed duplicates: 3
```

**Entrada**

Uma linha de palavras separadas por um espaço. Maiúsculas importam: `Code` e `code` são palavras diferentes.

**Saída**

`Unique:` seguido das palavras e depois `Removed duplicates: k`.

**O que você precisa saber**

- Um `HashSet` não promete ordem nenhuma. O Java tem o `LinkedHashSet`, "um conjunto que lembra a ordem"; em C#, junte um `HashSet<string>` ("já vi?" rápido) com uma `List<string>` (a ordem).
- `words.Length - unique.Count` é quantas foram removidas.
- O `Distinct()` do LINQ faria isso numa chamada; aqui monte você mesmo.
