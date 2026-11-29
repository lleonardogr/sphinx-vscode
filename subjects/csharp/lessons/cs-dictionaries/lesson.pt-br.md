## Em resumo

Um **`Dictionary<K, V>`** liga cada **chave** a um **valor**, como uma agenda liga nomes a números. `d[chave] = valor` adiciona ou substitui; `d[chave]` lê (e lança exceção se a chave faltar); `TryGetValue` e `GetValueOrDefault` leem com segurança.

```csharp
var counts = new Dictionary<string, int>();
foreach (string w in "a b a c a".Split(' '))
{
    counts[w] = counts.GetValueOrDefault(w) + 1;
}
Console.WriteLine(counts["a"]);                  // 3
if (counts.TryGetValue("z", out int n)) Console.WriteLine(n);
foreach (var (word, count) in counts)
{
    Console.WriteLine($"{word}: {count}");
}
```

Um **`SortedDictionary`** mantém as chaves em ordem.

**Cuidado:** um `Dictionary` simples não promete ordem quando você o percorre.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `Map<String, Integer> m = new HashMap<>();` | `var m = new Dictionary<string, int>();` |
| `m.put(k, v)` / `m.get(k)` | `m[k] = v` / `m[k]` |
| `m.getOrDefault(k, 0)` | `m.GetValueOrDefault(k)` |
| `m.merge(k, 1, Integer::sum)` | `m[k] = m.GetValueOrDefault(k) + 1` |
| `TreeMap` | `SortedDictionary` |
| `for (var e : m.entrySet())` | `foreach (var (key, value) in m)` |
