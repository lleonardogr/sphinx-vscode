## In short

A variable created inside a function is **local**: it's created on each call and disappears when the function returns. A variable outside every function is **global**: any function can change it, which makes bugs hard to track, so use them sparingly. A **`static` local** is in between: only its function sees it, but it's created once and **keeps its value between calls**.

<!-- readings -->

## 1. Local, global and static variables

```c
#include <stdio.h>

int calls_local(void) {
    int count = 0;           // created again on every call
    count++;
    return count;
}

int calls_static(void) {
    static int count = 0;    // created once, keeps its value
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

🧪 **Try it:** try to print `count` inside `main`: neither one is visible there.

## Practice

- Month Calendar
- Change Making
- Expression Evaluator
