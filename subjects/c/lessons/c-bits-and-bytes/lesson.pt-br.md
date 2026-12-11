## Em resumo

Todo inteiro é guardado como bits. O C deixa você escrever números em hexadecimal (`0x2A`), em que cada dígito hexa é exatamente 4 bits, e imprimi-los com `%X`. `%08X` completa com zeros até 8 dígitos. Não existe código do `printf` para binário, então a célula abaixo define um pequeno `print_bits`.

<!-- readings -->

## 1. Vendo os bits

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

🧪 **Experimente:** acrescente `0x0F` e `0xF0` ao array: cada dígito hexa é um grupo de 4 bits.

## Pratique

- Contar os bits
