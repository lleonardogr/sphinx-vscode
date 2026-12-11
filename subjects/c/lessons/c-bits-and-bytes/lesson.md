## In short

Every integer is stored as bits. C lets you write numbers in hexadecimal (`0x2A`), where each hex digit is exactly 4 bits, and print them with `%X`. `%08X` pads with zeros to 8 digits. There's no `printf` code for binary, so the cell below defines a small `print_bits`.

Don't confuse them with `&&` and `||`, which work on whole true/false values.

<!-- readings -->

## 1. Seeing the bits

```c
#include <stdint.h>
#include <stdio.h>

void print_bits(uint8_t v) {
    for (int i = 7; i >= 0; i--) {
        putchar((v >> i) & 1 ? '1' : '0');
    }
}

int main(void) {
    uint8_t values[] = {5, 0x2A, 255, 128};
    for (size_t i = 0; i < sizeof values / sizeof values[0]; i++) {
        printf("%3d = 0x%02X = ", values[i], values[i]);
        print_bits(values[i]);
        printf("\n");
    }
    return 0;
}
```

🧪 **Try it:** add `0x0F` and `0xF0` to the array: each hex digit is one group of 4 bits.

## Practice

- Count the Bits
