## Em resumo

`int[] a = { 4, 8, 15 };` cria um array com esses valores; `new int[5]` cria cinco zeros (`false` para `bool`, `null` para `string`). O tamanho nunca muda. Os índices vão de `0` a `Length - 1`; qualquer outro lança uma `IndexOutOfRangeException`.

`for (int i = 0; i < a.Length; i++)` dá cada índice, então você também pode olhar vizinhos ou escrever de volta. `foreach (int x in a)` dá só os valores, para leitura. Totais, máximos e contagens seguem o mesmo formato: uma variável antes do laço, atualizada dentro dele.

<!-- readings -->

## 1. Criando e indexando

```csharp
int[] a = { 4, 8, 15 };
int[] zeros = new int[5];
a[1] = 42;
Console.WriteLine($"{a[0]} {a[1]} {a[^1]} (length {a.Length})");
Console.WriteLine(string.Join(", ", zeros));
string[] names = new string[2];
Console.WriteLine(names[0] == null);
```

🧪 **Experimente:** leia `a[3]` e leia a exceção. Depois crie um `bool[3]` e imprima com `string.Join`.

## Pratique

- Soma de um array
- Maior e menor
- Contar ocorrências
- Acima da média (foreach)
