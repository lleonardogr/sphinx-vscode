## In short

`int grid[3][4];` is 3 rows of 4 ints, stored row after row. `grid[r][c]` reaches one cell, and two nested loops go through all of them. When you pass one to a function, the number of **columns** must be in the parameter: `void show(int g[][4], int rows)`.

A local array lives on the **stack**, which holds only a few megabytes. `int big[10000000];` inside a function can crash the program before it prints anything. For a big array, make it `static` (or global), which puts it in a separate area that lasts the whole program, or ask for heap memory with `malloc` (a later unit).

<!-- readings -->

## 1. 2D arrays

```c
#include <stdio.h>

void show(int g[][4], int rows) {
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < 4; c++) {
            printf("%3d", g[r][c]);
        }
        printf("\n");
    }
}

int main(void) {
    int table[3][4];
    for (int r = 0; r < 3; r++) {
        for (int c = 0; c < 4; c++) {
            table[r][c] = (r + 1) * (c + 1);
        }
    }
    show(table, 3);
    return 0;
}
```

🧪 **Try it:** add the sum of each row at the end of its line.

## Practice

- Game of Life
- Big Factorial
