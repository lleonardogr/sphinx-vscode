## In short

A C program has no class around it: it is a set of **functions**, and it starts at `main`. `#include <stdio.h>` brings in the standard input/output functions, such as `printf`. `main` returns an `int` to the operating system: `0` means "everything went fine".

int main(void) {
    printf("Hello!\n");
    return 0;
}
```

<!-- readings -->

![hello.c is preprocessed, compiled and linked by gcc into machine code, which the CPU runs directly, unlike Java's bytecode on the JVM](compile-steps.svg)

## 1. The shape of a C program

```c
#include <stdio.h>

int main(void) {
    printf("Hello from C!\n");
    printf("Same ");
    printf("line\n");
    return 0;
}
```

🧪 **Try it:** remove the `\n` from the first `printf` and run. In the next cells, plain statements are run inside a `main` for you, with the usual `#include`s.

## Practice

- Receipt Line
