## Em resumo

`int grid[3][4];` são 3 linhas de 4 ints, guardadas linha após linha. `grid[r][c]` alcança uma célula, e dois laços aninhados percorrem todas. Ao passar uma para uma função, o número de **colunas** precisa estar no parâmetro: `void show(int g[][4], int rows)`.

Um array local mora na **stack**, que só guarda alguns megabytes. `int big[10000000];` dentro de uma função pode derrubar o programa antes de ele imprimir qualquer coisa. Para um array grande, faça-o `static` (ou global), o que o põe numa área separada que dura o programa inteiro, ou peça memória do heap com `malloc` (numa unidade mais à frente).

<!-- readings -->

## 1. Arrays 2D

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

🧪 **Experimente:** acrescente a soma de cada linha no fim dela.

## Pratique

- Jogo da Vida
- Fatorial gigante
