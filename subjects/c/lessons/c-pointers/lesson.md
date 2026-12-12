## In short

Memory is a long row of numbered bytes, and each variable sits at some **address**. `&x` gives the address of `x`; `printf` shows addresses with `%p`. The actual numbers change from run to run, but the idea doesn't.

A **pointer** is a variable that holds an address. `int *p = &x;` makes `p` point to `x`. Then `*p` means "the variable `p` points to": reading `*p` reads `x`, and `*p = 9;` writes into `x`. The `*` has two jobs: in a declaration it says "pointer"; in an expression it **follows** the pointer. The slides show it step by step.

<!-- readings -->

![int x = 5 lives at 0x1000; p = &x stores that address; *p = 9 writes 9 into x through the pointer](pointer-steps.svg)

## 1. Every variable has an address

```c
int x = 5;
int y = 7;
printf("x = %d lives at %p\n", x, (void *) &x);
printf("y = %d lives at %p\n", y, (void *) &y);
printf("an int takes %zu bytes\n", sizeof x);
```

🧪 **Try it:** run it twice: do the addresses change? How far apart are `x` and `y`?

## Practice

- Sort Three
- Stats Through Pointers
