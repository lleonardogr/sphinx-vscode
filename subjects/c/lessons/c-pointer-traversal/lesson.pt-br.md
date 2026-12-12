## Em resumo

O nome de um array, usado numa expressão, é o **endereço do primeiro elemento**: `a` é `&a[0]`. Somar a um ponteiro o move em **elementos** inteiros, não em bytes: `a + 1` aponta para `a[1]`. É isso que `a[i]` significa de verdade: `*(a + i)`. Um ponteiro também pode percorrer um array com `p++`.

<!-- readings -->

## 1. Ponteiros e arrays

```c
int a[] = {10, 20, 30, 40};
printf("a == &a[0]? %d\n", a == &a[0]);
printf("*(a + 2) = %d, a[2] = %d\n", *(a + 2), a[2]);
int sum = 0;
for (int *p = a; p < a + 4; p++) {
    sum += *p;
}
printf("soma = %d\n", sum);
```

🧪 **Experimente:** imprima `(char *) (a + 1) - (char *) a`: um passo de um ponteiro de `int` são quantos bytes?

## Pratique

- Inverter palavras
- Achar todas as ocorrências
- Ordenação por várias chaves
