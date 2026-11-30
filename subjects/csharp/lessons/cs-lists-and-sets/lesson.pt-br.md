## Em resumo

Uma **`List<T>`** é um array que cresce e diminui: `Add`, `Insert`, `Remove`, `RemoveAt`, `Contains`, `Count` e `list[i]`. Um **`HashSet<T>`** guarda cada valor no máximo uma vez e responde "está aqui?" muito rápido; `Add` devolve `false` para uma repetição.

```csharp
var tasks = new List<string> { "wash", "cook" };
tasks.Add("read");
tasks.Remove("wash");
Console.WriteLine($"{tasks.Count}: {string.Join(", ", tasks)}");   // 2: cook, read
var seen = new HashSet<string>();
Console.WriteLine(seen.Add("hi"));   // True
Console.WriteLine(seen.Add("hi"));   // False: já estava lá
```

O `<T>` diz o que a coleção guarda: `List<int>`, `HashSet<string>`.

**Cuidado:** um `HashSet` não mantém a ordem em que você adicionou as coisas.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `List<Integer> a = new ArrayList<>();` | `var a = new List<int>();` |
| `a.size()`, `a.get(i)`, `a.set(i, x)` | `a.Count`, `a[i]`, `a[i] = x` |
| `a.remove(i)` (by index) / `a.remove(x)` | `a.RemoveAt(i)` / `a.Remove(x)` |
| `Set<String> s = new HashSet<>();` | `var s = new HashSet<string>();` |
| `LinkedHashSet` (mantém a ordem) | sem equivalente: um `HashSet` mais uma `List` |
