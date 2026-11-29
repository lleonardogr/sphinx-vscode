## Em resumo

Um laço `for` repete um bloco um número conhecido de vezes. O cabeçalho tem três partes: **começo** (`int i = 1`), **continue enquanto** (`i <= n`) e **depois de cada volta** (`i++`).

```csharp
int n = 5;
int sum = 0;
for (int i = 1; i <= n; i++)
{
    sum += i;              // um total acumulado
}
Console.WriteLine(sum);   // 15
for (int i = 10; i > 0; i -= 3)
{
    Console.Write(i + " ");   // 10 7 4 1
}
```

Um **total acumulado** começa antes do laço e cresce dentro dele; imprima depois.

**Cuidado:** `i < n` roda `n` vezes a partir de `0`, e `i <= n` a partir de `1`; trocar os dois dá uma volta a mais ou a menos.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `for (int i = 0; i < n; i++)` | `for (int i = 0; i < n; i++)` (igual) |
| `for (int x : numbers)` | `foreach (int x in numbers)` |
| `IO.print(x)` | `Console.Write(x)` |
