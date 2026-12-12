## Em resumo

Uma **struct** agrupa valores de tipos diferentes com um nome só, como uma classe do Java só com campos. O `typedef` dá um nome curto ao tipo, para você escrever `Point` em vez de `struct Point`. Crie uma com os valores entre chaves, em ordem, ou pelo nome do campo (`.y = 4`), e alcance os campos com um ponto.

<!-- readings -->

![Point b = a copia os campos, então mudar b não mexe em a; um ponteiro p = &a muda o próprio a](struct-copy-steps.pt-br.svg)

## 1. Uma struct agrupa valores

```c
#include <stdio.h>

typedef struct {
    int x;
    int y;
} Point;

int main(void) {
    Point a = {3, 4};
    Point b = {.y = 10, .x = -1};
    a.x = a.x + 1;
    printf("a = (%d, %d), b = (%d, %d)\n", a.x, a.y, b.x, b.y);
    return 0;
}
```

🧪 **Experimente:** acrescente um campo `char label` à struct, dê um valor a ele nos dois pontos e imprima.

## Pratique

- Frações
