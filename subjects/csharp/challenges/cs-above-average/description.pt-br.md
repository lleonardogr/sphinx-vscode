# Acima da média (foreach)

O laço **`foreach`** visita cada elemento de um array ou coleção sem usar índice:

```csharp
foreach (int number in numbers)
{
    // number é cada elemento, um de cada vez
}
```

Leia uma lista de números e imprima a **média** (duas casas decimais) e quantos números ficam **estritamente acima** da média.

**Use um laço `foreach`.** Você vai precisar percorrer os números duas vezes: uma para a média e outra para contar.

**Entrada**

- Linha 1: a quantidade de valores `n` (1 ≤ n ≤ 100)
- Linha 2: `n` inteiros separados por um espaço

**Saída**

```
Average: 3.00
Above average: 2
```

**O que você precisa saber**

- `(double)sum / n` divide com casas decimais; `sum / n` com dois ints as descartaria.
- `{average:F2}` imprime duas casas decimais.
- A variável do `foreach` é uma cópia de cada elemento: mudá-la não muda o array.
