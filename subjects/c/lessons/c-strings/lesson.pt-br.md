## Em resumo

O C não tem o tipo `String`. Uma string é um array de `char`, e o texto termina no caractere especial `'\0'` (o byte 0). `char s[] = "hi";` ocupa **3** bytes: `'h'`, `'i'` e `'\0'`. Toda função de string acha o fim andando até o `'\0'`, então ele precisa estar sempre lá. Os slides mostram os bytes.

<!-- readings -->

![Uma string em C é um array de char que termina em '\0': strlen conta até ele, e strcat escreve sobre ele e põe um novo no fim](string-bytes-steps.pt-br.svg)

## 1. Uma string é um array de char que termina em '\0'

```c
char s[] = "hi";
printf("sizeof: %zu, strlen: %zu\n", sizeof s, strlen(s));
for (size_t i = 0; i < sizeof s; i++) {
    printf("s[%zu] = '%c' (código %d)\n", i, s[i] ? s[i] : '0', s[i]);
}
printf("%s\n", s);
```

🧪 **Experimente:** mude o texto para `"hello"`: o que `sizeof` e `strlen` dão agora? Depois ponha `s[1] = '\0';` antes do último `printf`: onde o texto termina?

## Pratique

- Estatísticas de palavras
- Cifra de Vigenère
