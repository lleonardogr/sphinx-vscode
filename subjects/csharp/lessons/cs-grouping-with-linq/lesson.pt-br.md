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

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `Collectors.groupingBy(String::length)` | `GroupBy(w => w.Length)` |
| `Collectors.partitioningBy(s -> s >= 60)` | `ToLookup(s => s >= 60)` |
| `flatMap(…)` | `SelectMany(…)` |
| `Collectors.toMap(k, v)` | `ToDictionary(k, v)` |
| `groupingBy(…, Collectors.counting())` | `GroupBy(…).Select(g => (g.Key, g.Count()))` |
