## Em resumo

Um array mora no heap; a variável guarda uma seta para ele. `b = a` copia a seta, então os dois nomes alcançam o mesmo array, e passar um array para um método deixa o método mudá-lo. `(int[])a.Clone()` faz uma cópia separada. Os slides mostram os dois casos.

<!-- readings -->

![a aponta para um array; b = a faz b apontar para o mesmo array, então b[0] = 99 muda o que a vê; Clone faz uma cópia separada](array-reference-steps.pt-br.svg)

## 1. Arrays são compartilhados por referência

```csharp
int[] a = { 1, 2, 3 };
int[] b = a;
b[0] = 99;
Console.WriteLine(a[0]);
Double(a);
Console.WriteLine(string.Join(" ", a));

void Double(int[] values)
{
    for (int i = 0; i < values.Length; i++) values[i] *= 2;
}
```

🧪 **Experimente:** mude `int[] b = a;` para `int[] b = (int[])a.Clone();` e preveja a primeira linha de novo.

### Experimente outro caso

Preveja o conteúdo do array depois da troca. Estenda o exemplo para trocar os dois pares de um array de quatro elementos e experimente um array de comprimento ímpar.

```csharp
int[] a = {2, 4, 6, 8};
int last = a.Length - 1;
(a[0], a[last]) = (a[last], a[0]);
Console.WriteLine(string.Join(", ", a));
```

## Pratique

- Inverter um array
- Segundo maior
- Girar um array
