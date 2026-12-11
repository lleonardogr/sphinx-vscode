## Em resumo

`Split(' ')` corta em cada espaço, então espaços a mais deixam pedaços vazios; acrescente `StringSplitOptions.RemoveEmptyEntries` para descartá-los. `string.Join(separador, itens)` faz o contrário. `Trim()` tira os espaços do começo e do fim. Os slides acompanham uma linha bagunçada.

`Contains`, `StartsWith`, `EndsWith` e `IndexOf` (a posição, ou `-1`) buscam numa string. Um **intervalo** `s[a..b]` pega os índices de `a` até `b - 1`; `s[..3]` são os três primeiros caracteres e `s[3..]` o resto. `Replace(antigo, novo)` troca todas as ocorrências.

<!-- readings -->

![Cortar "  ana  bia carla " em cada espaço deixa pedaços vazios, RemoveEmptyEntries os descarta, e string.Join cola ana, bia, carla com vírgulas](split-join-steps.pt-br.svg)

## 1. Split, Join e Trim

```csharp
string line = "  ana  bia carla ";
Console.WriteLine(line.Split(' ').Length);
string[] names = line.Split(' ', StringSplitOptions.RemoveEmptyEntries);
Console.WriteLine(names.Length);
Console.WriteLine(string.Join(", ", names));
Console.WriteLine($"[{line.Trim()}]");
```

🧪 **Experimente:** corte `"a,b,,c"` nas vírgulas, com e sem `RemoveEmptyEntries`. Depois junte `names` com `" | "`.

## Pratique

- Iniciais
- Letras iniciais maiúsculas
