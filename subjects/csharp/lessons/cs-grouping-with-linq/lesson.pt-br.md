## Em resumo

`GroupBy(chave)` divide uma sequência em grupos, como o `GROUP BY` do SQL: cada grupo tem uma `Key` e é ele mesmo uma sequência dos seus elementos, na ordem original. `ToLookup` faz o mesmo de uma vez e pode ser indexado: `lookup[chave]`. `SelectMany` transforma cada elemento numa sequência e achata todas; `ToDictionary` monta um dicionário.

```csharp
string[] words = { "cat", "a", "house", "dog", "mouse" };
foreach (var g in words.GroupBy(w => w.Length).OrderBy(g => g.Key))
{
    Console.WriteLine($"{g.Key}: {string.Join(", ", g)}");   // 1: a  3: cat, dog  5: house, mouse
}
var passed = new[] { 72, 45, 60 }.ToLookup(s => s >= 60);
Console.WriteLine(passed[true].Count());                     // 2
var letters = words.SelectMany(w => w).Distinct().Count();   // letras diferentes
```

**Cuidado:** os grupos saem na ordem em que cada chave aparece pela primeira vez; ordene se precisar de outra ordem.

<!-- readings -->

![Agrupando cat a house dog mouse pelo tamanho: cat, a e house abrem os grupos 3, 1 e 5, dog e mouse entram nos seus, e OrderBy ordena os grupos 1, 3, 5](groupby-steps.pt-br.svg)

## 1. GroupBy

```csharp
string[] words = "the cat sat on the mat with a hat".Split(' ');
foreach (var g in words.GroupBy(w => w.Length).OrderBy(g => g.Key))
{
    Console.WriteLine($"{g.Key}: {string.Join(", ", g)} ({g.Count()})");
}
var counts = words.GroupBy(w => w).Where(g => g.Count() > 1).Select(g => $"{g.Key} x{g.Count()}");
Console.WriteLine(string.Join(", ", counts));
```

🧪 **Experimente:** agrupe as palavras pela primeira letra. Depois monte um `Dictionary<string, int>` de contagens com `ToDictionary(g => g.Key, g => g.Count())`.

## Pratique

- Agrupar palavras por tamanho
