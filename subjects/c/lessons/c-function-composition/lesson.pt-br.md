## Em resumo

Uma variável criada dentro de uma função é **local**: ela é criada a cada chamada e some quando a função termina. Uma variável fora de todas as funções é **global**: qualquer função pode mudá-la, o que dificulta achar bugs, então use pouco. Uma **local `static`** fica no meio: só a função dela a enxerga, mas ela é criada uma vez e **guarda o valor entre as chamadas**.

<!-- readings -->

## 1. Variáveis locais, globais e static

```c
#include <stdio.h>

int calls_local(void) {
    int count = 0;           // criada de novo a cada chamada
    count++;
    return count;
}

int calls_static(void) {
    static int count = 0;    // criada uma vez, guarda o valor
    count++;
    return count;
}

int main(void) {
    for (int i = 0; i < 3; i++) {
        printf("local: %d, static: %d\n", calls_local(), calls_static());
    }
    return 0;
}
```

🧪 **Experimente:** tente imprimir `count` dentro do `main`: nenhuma das duas é visível ali.

## Pratique

- Calendário do mês
- Formas de dar troco
- Avaliador de expressões
