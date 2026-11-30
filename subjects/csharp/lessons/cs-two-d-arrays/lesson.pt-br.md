## Em resumo

Uma grade de números cabe num **array retangular**: `int[,] grid = new int[rows, cols];`, lido com `grid[r, c]`. `grid.GetLength(0)` é o número de linhas e `grid.GetLength(1)` o de colunas. Dois laços aninhados visitam cada célula.

```csharp
int[,] grid = { { 1, 2, 3 }, { 4, 5, 6 } };
for (int r = 0; r < grid.GetLength(0); r++)
{
    int rowSum = 0;
    for (int c = 0; c < grid.GetLength(1); c++)
    {
        rowSum += grid[r, c];
    }
    Console.WriteLine($"linha {r}: {rowSum}");
}
char[][] board = { "X.O".ToCharArray(), ".X.".ToCharArray() };   // irregular
Console.WriteLine(board[1][1]);   // X
```

Um **array irregular** (`char[][]`) é um array de linhas, cada uma seu próprio array.

**Cuidado:** `grid.Length` é o total de células (6 aqui), não o número de linhas.

<!-- readings -->

## Vindo do Java?

A mesma ideia, em cada linguagem:

| Java | C# |
|---|---|
| `int[][] g = new int[2][3];` | `int[,] g = new int[2, 3];` (retangular) ou `int[][]` (irregular) |
| `g[r][c]` | `g[r, c]` |
| `g.length`, `g[0].length` | `g.GetLength(0)`, `g.GetLength(1)` |
