## Em resumo

Uma função em C parece um método `static` do Java sem classe em volta: um **tipo de retorno**, um nome, **parâmetros com tipo** entre parênteses e um corpo. O `return` devolve o resultado. Uma função que não devolve nada tem o tipo `void`.

O compilador lê o arquivo **de cima para baixo**. Quando chega numa chamada, ele já precisa conhecer a função: o tipo de retorno e os parâmetros. Ou defina a função acima da chamada, ou ponha um **protótipo** no topo, a primeira linha da função seguida de `;`, e defina-a em qualquer lugar abaixo. Os protótipos deixam o `main` no topo, onde é fácil de achar.

<!-- readings -->

![add_one(n) recebe a própria cópia x de n; mudar x deixa o n do main em 5](copy-call-steps.pt-br.svg)

## 1. Uma função: tipo, nome, parâmetros

```c
#include <stdio.h>

int square(int x) {
    return x * x;
}

void print_line(int width) {
    for (int i = 0; i < width; i++) {
        printf("-");
    }
    printf("\n");
}

int main(void) {
    print_line(12);
    printf("5 ao quadrado é %d\n", square(5));
    printf("square(square(3)) é %d\n", square(square(3)));
    print_line(12);
    return 0;
}
```

🧪 **Experimente:** escreva `int cube(int x)` usando `square`, e imprima `cube(4)`.

## Pratique

- Rolador de dados
- Verificação de Luhn
