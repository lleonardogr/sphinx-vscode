## In short

A heap block lasts until it's freed, even after the function that made it returns. So a function can build something on the heap and **return the pointer**. In return, the caller becomes responsible for calling `free`. Write that rule in a comment above the function.

<!-- readings -->

## 1. Memory that outlives the function

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns "word word word…" (times copies) in a new block. The caller frees it. */
char *repeat(const char *word, int times) {
    size_t len = strlen(word);
    char *out = malloc(times * (len + 1) + 1);
    if (out == NULL) {
        return NULL;
    }
    out[0] = '\0';
    for (int i = 0; i < times; i++) {
        if (i > 0) {
            strcat(out, " ");
        }
        strcat(out, word);
    }
    return out;
}

int main(void) {
    char *cheer = repeat("go", 3);
    if (cheer == NULL) {
        return 1;
    }
    printf("%s!\n", cheer);
    free(cheer);
    return 0;
}
```

🧪 **Try it:** change `repeat` to use a local array `char out[100];` and return it: read the warning. That array disappears when the function returns.

## Practice

- Pascal's Triangle
- Matrix Multiply
