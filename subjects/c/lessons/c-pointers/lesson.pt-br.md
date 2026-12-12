## Em resumo

A memória é uma fileira enorme de bytes numerados, e cada variável fica num **endereço**. `&x` devolve o endereço de `x`; o `printf` mostra endereços com `%p`. Os números mudam de uma execução para outra, mas a ideia não.

Um **ponteiro** é uma variável que guarda um endereço. `int *p = &x;` faz `p` apontar para `x`. Aí `*p` quer dizer "a variável para onde `p` aponta": ler `*p` lê `x`, e `*p = 9;` escreve em `x`. O `*` tem dois trabalhos: numa declaração ele diz "ponteiro"; numa expressão ele **segue** o ponteiro. Os slides mostram isso passo a passo.

<!-- readings -->

![int x = 5 mora em 0x1000; p = &x guarda esse endereço; *p = 9 escreve 9 em x pelo ponteiro](pointer-steps.pt-br.svg)

## 1. Toda variável tem um endereço

```c
int x = 5;
int y = 7;
printf("x = %d mora em %p\n", x, (void *) &x);
printf("y = %d mora em %p\n", y, (void *) &y);
printf("um int ocupa %zu bytes\n", sizeof x);
```

🧪 **Experimente:** rode duas vezes: os endereços mudam? Qual a distância entre `x` e `y`?

## Pratique

- Ordenar três
- Estatísticas por ponteiros
