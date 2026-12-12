## Em resumo

Quando os valores são inteiros pequenos, como notas de 0 a 100, o **counting sort** nem compara: ele conta quantas vezes cada valor aparece, e depois os escreve de volta em ordem, em O(n + k) para k valores possíveis.

No Java, `Arrays.sort` num `int[]` usa um quicksort, e em objetos um merge sort guiado por um **comparador**, como `Comparator.comparingInt(String::length)`. Essa ordenação é **estável**: elementos iguais mantêm a ordem, então ordenar por uma segunda chave e depois pela primeira dá as duas ordens de uma vez.

O **quicksort** escolhe um pivô, move os valores menores para a esquerda e os maiores para a direita (uma **partição**), e depois ordena cada lado. Na média ele é O(n log n), mas um pivô ruim toda vez, como o primeiro elemento de um array já ordenado, o deixa O(n²). Conte as comparações:

<!-- readings -->

## 1. Quicksort e pivôs ruins

```java
int n = 3000;
int[] aleatorio = new Random(3).ints(n, 0, 1_000_000).toArray();
quicksort(aleatorio, 0, n - 1);
IO.println(String.format("aleatório: %,d comparações", comparisons));

comparisons = 0;
int[] ordenado = new int[n];
for (int i = 0; i < n; i++) {
    ordenado[i] = i;
}
quicksort(ordenado, 0, n - 1);
IO.println(String.format("ordenado:  %,d comparações (n²/2 = %,d)", comparisons, (long) n * n / 2));
```

🧪 **Experimente:** tente n = 10.000 no array ordenado: o que acontece com a pilha de chamadas? Como escolher um pivô aleatório ajudaria?

## Pratique

- Notas da prova
- Agenda unificada
