## Em resumo

Um **algoritmo** é uma lista finita de passos precisos que resolve um problema, e o mesmo problema costuma ter vários. Para achar um número numa lista, a **busca linear** confere os itens um por um: até n passos. Se a lista estiver **ordenada**, a **busca binária** confere o meio e joga metade fora a cada vez: cerca de log₂ n passos. Os slides jogam um jogo de adivinhação.

Para comparar algoritmos, conte **passos**, não segundos, e descreva como eles crescem com o tamanho da entrada n. O **Big O** fica só com a parte que cresce mais rápido: 3n + 5 passos é O(n), n² + 100n é O(n²). As constantes importam cada vez menos conforme n cresce, enquanto a forma do crescimento decide tudo.

<!-- readings -->

![Achando o 37 entre 1 e 100 chutando sempre o meio: 50, 25, 37, três passos em vez de 37](guess-steps.pt-br.svg)

## 1. Busca linear e binária

```java
for (long n = 10; n <= 10_000_000_000L; n *= 10) {
    int halvings = 0;
    for (long left = n; left > 1; left /= 2) {
        halvings++;
    }
    IO.println(String.format("%,16d itens: cerca de %2d passos", n, halvings));
}
```

🧪 **Experimente:** dez bilhões de itens em cerca de 33 passos: quantos passos a busca linear precisaria no pior caso?

## Pratique

- Passos da busca
