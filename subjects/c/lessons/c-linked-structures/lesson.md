## In short

Below, three nodes are created as ordinary local variables and linked by hand.

There's no index: reaching the 100th node means following 100 pointers.

Real lists grow while the program runs, so each node comes from `malloc`. Adding at the **head** is the simplest: the new node points to the old head, and becomes the new head. It takes the same time however long the list is. The slides show the list growing and being freed.

<!-- readings -->

![Pushing 3, 5 and 7 at the head gives 7 → 5 → 3 → NULL; freeing saves head->next before freeing each node](linked-list-steps.svg)

## 1. A node points to the next one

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
    printf("after c comes %s\n", c.next == NULL ? "NULL" : "another node");
    return 0;
}
```

🧪 **Try it:** insert a node `x` with value 6 between `a` and `b` by changing only pointers: `x.next = &b; a.next = &x;`.

## Practice

- RPN Calculator
