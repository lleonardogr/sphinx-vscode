## Em resumo

A cada volta do laço de fora, o laço de dentro recomeça e roda até o fim. Com 3 linhas e 4 colunas, o corpo de dentro roda 12 vezes. Os slides mostram um triângulo, em que o limite de dentro cresce com a linha.

<!-- readings -->

![Para cada linha, o laço de dentro imprime row estrelas: 1, depois 2, depois 3, seis estrelas ao todo](nested-loops-steps.pt-br.svg)

## 1. Linhas e colunas

```csharp
for (int row = 1; row <= 3; row++)
{
    for (int col = 1; col <= 4; col++)
    {
        Console.Write($"{row * col,4}");
    }
    Console.WriteLine();
}
```

🧪 **Experimente:** mude o limite de dentro para `col <= row`, depois para `col <= 4 - row`. `{x,4}` completa cada número até 4 colunas: tente `{x,2}`.

## Pratique

- Tabuada
- Pirâmide de números
