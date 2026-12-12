## Em resumo

`ToLookup(chave)` agrupa na hora e deixa você pedir um grupo pela chave; uma chave sem elementos dá uma sequência vazia, não um erro. Com uma chave `bool` ele divide em dois, como o `partitioningBy` do Java. `ToDictionary(chave, valor)` monta um dicionário num passo (as chaves precisam ser únicas).

`SelectMany` transforma cada elemento numa sequência e achata os resultados numa só: frases em palavras, linhas em pares `(palavra, número da linha)`. A forma com dois parâmetros, `SelectMany((line, i) => …)`, também dá a posição, que é como um índice de palavras sabe a linha.

<!-- readings -->

## 1. ToLookup e ToDictionary

```csharp
var students = new[] { ("ana", 72), ("bruno", 45), ("carla", 60) };
var groups = students.ToLookup(s => s.Item2 >= 60);
Console.WriteLine($"aprovados: {string.Join(", ", groups[true].Select(s => s.Item1))}");
Console.WriteLine($"reprovados: {string.Join(", ", groups[false].Select(s => s.Item1))}");
var byName = students.ToDictionary(s => s.Item1, s => s.Item2);
Console.WriteLine(byName["carla"]);
```

🧪 **Experimente:** faça todos passarem: quanto é `groups[false].Count()`? Depois acrescente uma segunda `"ana"` e leia o que o `ToDictionary` diz.

## Pratique

- Aprovado ou reprovado (ToLookup)
- Índice de palavras (SelectMany)
