## Em resumo

Ordenar deixa os dados fáceis de buscar, agrupar e comparar, e as principais ordenações O(n log n) usam uma de duas ideias.

O **merge sort** intercala sequências ordenadas. Intercalar duas listas ordenadas custa uma comparação por valor retirado, então uma passada por n valores custa uns n. Comece com sequências de 1 e dobre o tamanho a cada passada: depois de log₂ n passadas sobra uma sequência ordenada, com O(n log n) no total, sempre.

![As passadas do merge sort em 8 valores](passes.pt-br.svg)

O **quicksort** escolhe um pivô, move os valores menores para a esquerda dele e os maiores para a direita (uma **partição**), e ordena cada lado. Ele é O(n log n) em média, mas um pivô ruim toda vez, como o primeiro elemento de um array ordenado, o deixa O(n²).

Quando os valores são inteiros pequenos, como notas de 0 a 100, a **ordenação por contagem** nem compara: ela conta quantas vezes cada valor aparece, em O(n + k) para k valores possíveis.

Em Java, `Arrays.sort` num `int[]` usa um quicksort, e em objetos um merge sort guiado por um **comparator**, como `Comparator.comparingInt(Meeting::start)`. Essa ordenação é **estável**: elementos iguais mantêm a ordem em que estavam.

Cuidado: um comparator escrito como `a - b` pode estourar. Use `Integer.compare(a, b)`.

<!-- readings -->

![Intercalando 2 5 8 com 1 6 9: a cada vez sai o menor valor da frente, dando 1 2 5 6 8 9](merge-steps.pt-br.svg)

## 1. Por que O(n log n) importa

```java
int n = 20_000;
int[] a = new Random(2).ints(n, 0, 1_000_000).toArray();
int[] b = a.clone();

long inicio = System.nanoTime();
for (int i = 0; i < n; i++) { // ordenação por seleção
    int min = i;
    for (int j = i + 1; j < n; j++) {
        if (a[j] < a[min]) {
            min = j;
        }
    }
    int t = a[i];
    a[i] = a[min];
    a[min] = t;
}
long meio = System.nanoTime();
Arrays.sort(b);
long fim = System.nanoTime();

IO.println("seleção:     " + (meio - inicio) / 1_000_000 + " ms");
IO.println("Arrays.sort: " + (fim - meio) / 1_000_000 + " ms");
IO.println("mesmo resultado: " + Arrays.equals(a, b));
```

🧪 **Experimente:** corte n pela metade: quanto o selection sort fica mais rápido, e o Arrays.sort? Por que um muda quatro vezes e o outro umas duas?

## Pratique

- Rastro do merge
- Distância entre rankings
