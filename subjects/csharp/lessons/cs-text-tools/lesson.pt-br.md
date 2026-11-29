## Em resumo

`Split` corta uma string num array, `string.Join` cola um array de volta, `Trim` tira espaços das pontas, e `Contains`, `IndexOf`, `StartsWith`, `Replace`, `ToUpper` e `ToLower` resolvem quase tudo. Um **intervalo** pega um pedaço: `s[1..4]` são os índices de 1 a 3.

```csharp
string line = "  ana  bia carla ";
string[] names = line.Split(' ', StringSplitOptions.RemoveEmptyEntries);
Console.WriteLine(string.Join(", ", names));   // ana, bia, carla
string word = "hello";
Console.WriteLine(word[..1].ToUpper() + word[1..]);   // Hello
var sb = new StringBuilder();       // using System.Text;
for (int i = 0; i < 3; i++) sb.Append(i).Append(';');
Console.WriteLine(sb);              // 0;1;2;
```

**Cuidado:** `+=` numa string copia o texto todo a cada vez; num laço longo, use um `StringBuilder`.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `s.split(" +")` (uma regex) | `s.Split(' ', StringSplitOptions.RemoveEmptyEntries)` |
| `String.join(", ", list)` | `string.Join(", ", list)` |
| `s.substring(1, 4)` | `s[1..4]` ou `s.Substring(1, 3)` (início, **tamanho**) |
| `s.isEmpty()`, `s.isBlank()` | `s == ""`, `string.IsNullOrWhiteSpace(s)` |
| `StringBuilder sb = new StringBuilder();` | `var sb = new StringBuilder();` (`using System.Text;`) |
