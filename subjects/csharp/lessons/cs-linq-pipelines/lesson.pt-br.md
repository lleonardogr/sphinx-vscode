## Em resumo

O **LINQ** (Language-Integrated Query) processa uma coleção como um encadeamento de passos em vez de laços: *fique com alguns* (`Where`), *transforme* (`Select`), *ordene* (`OrderBy`), *tire repetidos* (`Distinct`), *pegue alguns* (`Take`), e *termine* com `ToList`, `Count`, `Sum`, `Max`, `Average` ou `string.Join`. É a versão do C# da Stream API do Java.

```csharp
int[] numbers = { 5, 2, 8, 3, 8, 6 };
var evens = numbers.Where(n => n % 2 == 0)       // 2 8 8 6
                   .Distinct()                   // 2 8 6
                   .OrderBy(n => n)              // 2 6 8
                   .Select(n => n * n);          // 4 36 64
Console.WriteLine(string.Join(" ", evens));
Console.WriteLine(numbers.Sum() + " " + numbers.Max() + " " + numbers.Average());
```

**Cuidado:** uma consulta roda de forma **preguiçosa**, cada vez que é usada; chame `ToList()` para rodá-la uma vez e guardar os resultados.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `list.stream()` | nada: o LINQ funciona em qualquer coleção |
| `filter` / `map` | `Where` / `Select` |
| `sorted()` / `distinct()` / `limit(n)` | `Order()` / `Distinct()` / `Take(n)` |
| `mapToInt(…).sum()`, `.average().getAsDouble()` | `Sum()`, `Average()` |
| `collect(Collectors.toList())` / `.toList()` | `ToList()` |
| `Collectors.joining(", ")` | `string.Join(", ", …)` |
