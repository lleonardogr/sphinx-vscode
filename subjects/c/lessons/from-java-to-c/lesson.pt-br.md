## Em resumo

Um programa em C não tem classe em volta: ele é um conjunto de **funções**, e começa no `main`. `#include <stdio.h>` traz as funções padrão de entrada e saída, como o `printf`. O `main` devolve um `int` para o sistema operacional: `0` quer dizer "tudo certo".

int main(void) {
    printf("Olá!\n");
    return 0;
}
```

<!-- readings -->

![O hello.c é pré-processado, compilado e ligado pelo gcc em código de máquina, que a CPU roda direto, ao contrário do bytecode do Java na JVM](compile-steps.pt-br.svg)

## 1. O formato de um programa em C

```c
#include <stdio.h>

int main(void) {
    printf("Olá do C!\n");
    printf("Mesma ");
    printf("linha\n");
    return 0;
}
```

🧪 **Experimente:** tire o `\n` do primeiro `printf` e rode. Nas próximas células, instruções soltas são rodadas dentro de um `main` para você, com os `#include` de costume.

## Pratique

- Linha do recibo
