## Em resumo

Um bloco do heap dura até ser liberado, mesmo depois que a função que o criou termina. Então uma função pode montar algo no heap e **devolver o ponteiro**. Em troca, quem chama passa a ser responsável por chamar `free`. Escreva essa regra num comentário acima da função.

<!-- readings -->

## 1. Memória que dura mais que a função

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Devolve "palavra palavra…" (times cópias) num bloco novo. Quem chama libera. */
char *repeat(const char *word, int times) {
    size_t len = strlen(word);
    char *out = malloc(times * (len + 1) + 1);
    if (out == NULL) {
        return NULL;
    }
    out[0] = '\0';
    for (int i = 0; i < times; i++) {
        if (i > 0) {
            strcat(out, " ");
        }
        strcat(out, word);
    }
    return out;
}

int main(void) {
    char *cheer = repeat("vai", 3);
    if (cheer == NULL) {
        return 1;
    }
    printf("%s!\n", cheer);
    free(cheer);
    return 0;
}
```

🧪 **Experimente:** mude o `repeat` para usar um array local `char out[100];` e devolvê-lo: leia o aviso. Esse array some quando a função termina.

## Pratique

- Triângulo de Pascal
- Multiplicação de matrizes
