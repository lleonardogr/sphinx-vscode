## Em resumo

Uma **busca linear** confere cada elemento por vez: simples, e funciona em qualquer array. Para **trocar** dois elementos você precisa de uma variável temporária. Uma **ordenação** repete passos de comparar e trocar até o array ficar em ordem; depois disso, a **busca binária** acha um valor cortando a faixa de busca pela metade a cada passo.

```java
void main() {
    int[] a = {42, 7, 19, 3};
    int target = 19;
    int at = -1;
    for (int i = 0; i < a.length; i++) {
        if (a[i] == target) {
            at = i;
            break;
        }
    }
    IO.println(target + " está no índice " + at);
    int tmp = a[0];                    // troca o primeiro e o último
    a[0] = a[3];
    a[3] = tmp;
    Arrays.sort(a);                    // a ordenação da biblioteca
    IO.println(Arrays.toString(a) + ", 19 em " + Arrays.binarySearch(a, 19));
}
```

**Cuidado:** a busca binária num array fora de ordem dá respostas erradas, sem nenhum erro.

<!-- readings -->
