## Em resumo

Uma **lambda** é uma funçãozinha sem nome que você passa adiante como um valor: `x => x * x` recebe `x` e devolve o quadrado. Métodos que precisam de um "como" recebem uma: `Sort` recebe como comparar, `OrderBy` recebe pelo que ordenar. `Func<int, int>` é o tipo de uma função de `int` para `int`; `Action<string>` não devolve nada.

```csharp
Func<int, int> square = x => x * x;
Console.WriteLine(square(7));                 // 49
var people = new List<(string Name, int Age)> { ("ana", 19), ("bruno", 17), ("di", 17) };
people.Sort((a, b) => a.Age.CompareTo(b.Age));
foreach (var p in people.OrderByDescending(p => p.Name.Length).ThenBy(p => p.Name))
{
    Console.WriteLine(p.Name);                // bruno, ana, di
}
```

Uma comparação devolve um número negativo quando `a` vem antes, zero num empate, um número positivo senão.

**Cuidado:** `OrderBy` devolve uma sequência nova ordenada; `Sort` muda a própria lista.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `x -> x * x` | `x => x * x` |
| `Function<Integer, Integer>`, `Consumer<String>`, `Predicate<T>` | `Func<int, int>`, `Action<string>`, `Func<T, bool>` |
| `Comparator.comparing(P::age).thenComparing(P::name)` | `.OrderBy(p => p.Age).ThenBy(p => p.Name)` |
| `String::length` (referência a método) | `s => s.Length`, ou um grupo de método como `int.Parse` |
