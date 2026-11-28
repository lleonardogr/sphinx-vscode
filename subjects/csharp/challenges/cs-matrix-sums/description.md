# Matrix Sums

A **matrix** is a grid of numbers with rows and columns. Read one and print the sum of each row, the sum of each column, and the total.

For

```
1 2 3
4 5 6
```

the output is

```
Row sums: 6 15
Column sums: 5 7 9
Total: 21
```

**Input**

- Line 1: `rows cols` (1 to 20 each)
- Then `rows` lines with `cols` integers

**Output**

The three lines above, with the sums separated by single spaces.

**Things to know**

- C# has **rectangular arrays**: `int[,] grid = new int[rows, cols];`, read with `grid[r, c]`. `grid.GetLength(0)` is the number of rows and `grid.GetLength(1)` the number of columns.
- (C# also has *jagged* arrays, `int[][]`, an array of rows like Java's.)
- Two nested loops visit every cell: the outer one picks the row, the inner one the column.
