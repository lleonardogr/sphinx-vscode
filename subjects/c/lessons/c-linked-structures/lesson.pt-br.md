## Em resumo

Abaixo, três nós são criados como variáveis locais comuns e ligados à mão.

Não há índice: chegar ao 100º nó quer dizer seguir 100 ponteiros.

Listas de verdade crescem enquanto o programa roda, então cada nó vem do `malloc`. Pôr na **cabeça** é o mais simples: o nó novo aponta para a cabeça antiga e vira a nova cabeça. Isso leva o mesmo tempo, seja qual for o tamanho da lista. Os slides mostram a lista crescendo e sendo liberada.

<!-- readings -->

![Empilhar 3, 5 e 7 na head dá 7 → 5 → 3 → NULL; para liberar, guarde head->next antes de liberar cada nó](linked-list-steps.pt-br.svg)

## 1. Um nó aponta para o próximo

```c
#include <stdio.h>

typedef struct Node {
    int value;
    struct Node *next;
} Node;

int main(void) {
    Node c = {3, NULL};
    Node b = {5, &c};
    Node a = {7, &b};
    printf("%d -> %d -> %d\n", a.value, a.next->value, a.next->next->value);
    printf("depois de c vem %s\n", c.next == NULL ? "NULL" : "outro nó");
    return 0;
}
```

🧪 **Experimente:** insira um nó `x` com valor 6 entre `a` e `b` mudando só ponteiros: `x.next = &b; a.next = &x;`.

## Pratique

- Calculadora RPN
