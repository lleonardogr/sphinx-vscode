## In short

To add at the **end**, walk to the last node (the one whose `next` is `NULL`) and link the new node there. Walking makes it slower on long lists; keeping a `tail` pointer to the last node avoids the walk. An empty list is a special case: the new node becomes the head.

<!-- readings -->

## 1. Adding at the end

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
        return n;                   // the list was empty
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

🧪 **Try it:** compare with the push step: now the order is the order of the calls. Remove the `if (head == NULL)` case and run: what goes wrong with the first value?

## Practice

- Printer Queue
- Undo and Redo
- BST Word Counter
