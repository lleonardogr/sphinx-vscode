## Em resumo

Para pôr no **fim**, ande até o último nó (aquele cujo `next` é `NULL`) e ligue o nó novo ali. Andar deixa isso mais lento em listas longas; guardar um ponteiro `tail` para o último nó evita a caminhada. Uma lista vazia é um caso especial: o nó novo vira a cabeça.

<!-- readings -->

## 1. Pondo no fim

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int value;
    struct Node *next;
} Node;

Node *append(Node *head, int value) {
    Node *n = malloc(sizeof *n);
    if (n == NULL) {
        exit(1);
    }
    n->value = value;
    n->next = NULL;
    if (head == NULL) {
        return n;                   // a lista estava vazia
    }
    Node *last = head;
    while (last->next != NULL) {
        last = last->next;
    }
    last->next = n;
    return head;
}

int main(void) {
    Node *head = NULL;
    for (int v = 1; v <= 4; v++) {
        head = append(head, v * 10);
    }
    for (Node *p = head; p != NULL; p = p->next) {
        printf("%d ", p->value);
    }
    printf("\n");
    while (head != NULL) {
        Node *next = head->next;
        free(head);
        head = next;
    }
    return 0;
}
```

🧪 **Experimente:** compare com o passo do push: agora a ordem é a das chamadas. Tire o caso `if (head == NULL)` e rode: o que dá errado com o primeiro valor?

## Pratique

- Fila de impressão
- Desfazer e refazer
- Contador de palavras com ABB
