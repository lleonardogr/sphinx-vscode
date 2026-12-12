## Em resumo

Em geral dá para ler o Big O nos laços: um laço sobre a entrada é O(n), um laço dentro de outro é O(n²), e um laço que corta pela metade (ou dobra) um valor é O(log n). O **selection sort**, que acha o menor número restante n vezes, é O(n²); os melhores algoritmos de ordenação gerais são O(n log n).

A um bilhão de passos por segundo, ordenar um milhão de números em O(n log n) leva uma fração de segundo; em O(n²), mais de 15 minutos. Para entradas grandes, um algoritmo melhor ganha de um computador mais rápido.

<!-- readings -->

## 1. Lendo o Big O nos laços

```java
int n = 1000;
long one = 0, nested = 0, halving = 0;
for (int i = 0; i < n; i++) one++;
for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) nested++;
for (int i = n; i > 1; i /= 2) halving++;
IO.println("um laço: " + one + ", aninhados: " + nested + ", cortando ao meio: " + halving);
```

🧪 **Experimente:** dobre n para 2000 e preveja cada contagem antes: qual dobra, qual quadruplica, e qual cresce só 1?

## Pratique

- Passo a passo da ordenação por seleção
- Potência rápida
- Soma de pares: lento e rápido
