## Em resumo

Um **array** guarda um número fixo de valores de um tipo, lado a lado. `numbers[i]` lê ou escreve o elemento no índice `i`, de `0` a `numbers.Length - 1`. Um `int[]` novo começa cheio de zeros.

```csharp
int[] numbers = { 4, 8, 15, 16 };
int[] scores = new int[3];        // 0 0 0
scores[0] = 10;
int sum = 0;
foreach (int n in numbers)
{
    sum += n;
}
Console.WriteLine(sum);                       // 43
Console.WriteLine(string.Join(" ", numbers)); // 4 8 15 16
```

Use `for` quando precisar do índice, `foreach` quando só precisar dos valores.

**Cuidado:** `int[] b = a;` não copia o array: `a` e `b` são dois nomes para o mesmo.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `int[] a = new int[3];` | `int[] a = new int[3];` (igual) |
| `a.length` | `a.Length` |
| `Arrays.toString(a)` | `string.Join(" ", a)` |
| `Arrays.sort(a)` | `Array.Sort(a)` |
| `ArrayIndexOutOfBoundsException` | `IndexOutOfRangeException` |
