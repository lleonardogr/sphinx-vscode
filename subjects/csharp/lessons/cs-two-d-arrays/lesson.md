## In short

A grid of numbers fits in a **rectangular array**: `int[,] grid = new int[rows, cols];`, read with `grid[r, c]`. `grid.GetLength(0)` is the number of rows and `grid.GetLength(1)` the number of columns. Two nested loops visit every cell.

```csharp
int[,] grid = { { 1, 2, 3 }, { 4, 5, 6 } };
for (int r = 0; r < grid.GetLength(0); r++)
{
    int rowSum = 0;
    for (int c = 0; c < grid.GetLength(1); c++)
    {
        rowSum += grid[r, c];
    }
    Console.WriteLine($"row {r}: {rowSum}");
}
char[][] board = { "X.O".ToCharArray(), ".X.".ToCharArray() };   // jagged
Console.WriteLine(board[1][1]);   // X
```

A **jagged array** (`char[][]`) is an array of rows, each its own array.

**Watch out:** `grid.Length` is the total number of cells (6 here), not the number of rows.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `int[][] g = new int[2][3];` | `int[,] g = new int[2, 3];` (rectangular) or `int[][]` (jagged) |
| `g[r][c]` | `g[r, c]` |
| `g.length`, `g[0].length` | `g.GetLength(0)`, `g.GetLength(1)` |
