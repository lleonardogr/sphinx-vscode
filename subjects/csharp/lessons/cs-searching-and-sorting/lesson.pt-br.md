## Em resumo

O **bubble sort** anda pelo array trocando vizinhos fora de ordem; cada passada empurra o maior valor que sobrou para o fim, e uma passada sem trocas quer dizer que está ordenado. A **busca binária** acha um valor num array **ordenado** olhando o meio e jogando fora a metade que não pode tê-lo.

```csharp
int[] a = { 5, 1, 4, 2 };
for (int pass = 0; pass < a.Length - 1; pass++)
    for (int j = 0; j < a.Length - 1 - pass; j++)
        if (a[j] > a[j + 1])
            (a[j], a[j + 1]) = (a[j + 1], a[j]);   // troca
int low = 0, high = a.Length - 1, target = 4;
while (low <= high)
{
    int mid = (low + high) / 2;
    if (a[mid] == target) break;
    if (a[mid] < target) low = mid + 1; else high = mid - 1;
}
```

**Cuidado:** a busca binária só funciona com dados ordenados.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `int t = a[j]; a[j] = a[j+1]; a[j+1] = t;` | `(a[j], a[j + 1]) = (a[j + 1], a[j]);` (troca com tupla) |
| `Arrays.sort(a)` | `Array.Sort(a)` |
| `Arrays.binarySearch(a, x)` | `Array.BinarySearch(a, x)` |
