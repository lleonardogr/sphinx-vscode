## Em resumo

`int temps[7];` cria 7 ints lado a lado na memória. Você pode dar os primeiros valores entre chaves: `int temps[7] = {21, 23, 19};` e **o resto começa em 0**. Com a lista completa, dá para omitir o tamanho: `int primes[] = {2, 3, 5, 7};`. Um array local sem valores iniciais guarda **lixo** até você preenchê-lo.

<!-- readings -->

![int a[4] guarda quatro ints em sequência nos endereços 1000, 1004, 1008 e 1012; a[2] fica em 1008, e a[4] lê além do fim sem nenhuma conferência](array-address-steps.pt-br.svg)

## 1. Declarando um array

```c
int temps[7] = {21, 23, 19};
for (int i = 0; i < 7; i++) {
    printf("%d ", temps[i]);
}
printf("\n");
int primes[] = {2, 3, 5, 7};
primes[0] = 11;
printf("primeiro: %d, último: %d\n", primes[0], primes[3]);
```

🧪 **Experimente:** escreva `int zeros[5] = {0};` e imprima: um jeito comum de começar um array em 0.

## Pratique

- Histograma
- Crivo de Eratóstenes
- Buffer circular
