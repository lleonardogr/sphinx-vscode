## In short

A **struct** groups values of different types under one name, like a Java class with only fields. `typedef` gives the type a short name, so you write `Point` instead of `struct Point`. Create one with the values in braces, in order, or by field name (`.y = 4`), and reach the fields with a dot.

<!-- readings -->

![Point b = a copies the fields, so changing b leaves a alone; a pointer p = &a changes a itself](struct-copy-steps.svg)

## 1. A struct groups values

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

🧪 **Try it:** add a field `char label` to the struct, give it a value in both points and print it.

## Practice

- Fractions
