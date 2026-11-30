## Em resumo

Um **array 2D** é um array de linhas: `int[][] grid = new int[3][4];` tem 3 linhas de 4 colunas. `grid[linha][coluna]` alcança uma célula, `grid.length` é o número de linhas, e `grid[r].length` o número de colunas da linha `r`. Dois laços aninhados visitam todas as células.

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
    IO.println(xs + " X, centro " + board[1][1]);
}
```

**Cuidado:** o primeiro índice é a **linha**, o segundo a **coluna**: `grid[2][0]` é a linha 2, coluna 0.

<!-- readings -->
