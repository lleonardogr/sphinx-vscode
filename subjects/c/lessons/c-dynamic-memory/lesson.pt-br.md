## Em resumo

O tamanho de um array é fixo quando você escreve o código, e um array local some quando a função dele termina. As duas coisas são um problema quando o tamanho vem dos dados (quantos números o usuário vai digitar?) ou quando os dados precisam durar mais que a função. A resposta é o **heap**: uma área grande onde o programa pede blocos enquanto roda, e os devolve quando termina.

<!-- readings -->

![malloc reserva um bloco no heap, realloc o aumenta (talvez movendo-o) e free o devolve, enquanto o ponteiro guarda o endereço antigo até receber NULL](malloc-steps.pt-br.svg)

## 1. Por que pedir memória durante a execução?

```c
int n = 5;                              // imagine que isso veio da entrada
int *squares = malloc(n * sizeof *squares);
if (squares == NULL) {
    return 1;                           // sem memória: desiste
}
for (int i = 0; i < n; i++) {
    squares[i] = i * i;                 // usado como um array
}
for (int i = 0; i < n; i++) {
    printf("%d ", squares[i]);
}
printf("\n");
free(squares);                          // devolve
```

🧪 **Experimente:** mude `n` para 12 e rode: o tamanho agora é só uma variável.

## Pratique

- Quantidade desconhecida
- Linha mais longa
