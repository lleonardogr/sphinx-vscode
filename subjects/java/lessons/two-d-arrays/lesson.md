## In short

A **2D array** is an array of rows: `int[][] grid = new int[3][4];` has 3 rows of 4 columns. `grid[row][col]` reaches one cell, `grid.length` is the number of rows, and `grid[r].length` the number of columns in row `r`. Two nested loops visit every cell.

```java
void main() {
    char[][] board = {
        {'X', 'O', ' '},
        {' ', 'X', 'O'},
        {' ', ' ', 'X'},
    };
    int xs = 0;
    for (int r = 0; r < board.length; r++) {
        for (int c = 0; c < board[r].length; c++) {
            if (board[r][c] == 'X') {
                xs++;
            }
        }
    }
    IO.println(xs + " X's, centre " + board[1][1]);
}
```

**Watch out:** the first index is the **row**, the second the **column**: `grid[2][0]` is row 2, column 0.

<!-- readings -->
