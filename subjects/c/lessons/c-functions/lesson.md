## In short

A C function looks like a Java `static` method with no class around it: a **return type**, a name, **typed parameters** in parentheses, and a body. `return` gives back the result. A function that returns nothing has the type `void`.

The compiler reads the file **from top to bottom**. When it reaches a call, it must already know the function: its return type and parameters. Either define the function above the call, or put a **prototype** at the top, the function's first line followed by `;`, and define it anywhere below. Prototypes let `main` stay at the top, where it's easy to find.

<!-- readings -->

![add_one(n) gets its own copy x of n; changing x leaves main's n at 5](copy-call-steps.svg)

## 1. A function: type, name, parameters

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
    printf("5 squared is %d\n", square(5));
    printf("square(square(3)) is %d\n", square(square(3)));
    print_line(12);
    return 0;
}
```

🧪 **Try it:** write `int cube(int x)` using `square`, and print `cube(4)`.

## Practice

- Dice Roller
- Luhn Check
