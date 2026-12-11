## Em resumo

Um computador faz cerca de **10⁸ passos simples por segundo**, então leia os limites da entrada antes de escrever o código. Com n até 200.000, um laço sobre todos os pares são 4 × 10¹⁰ passos (minutos), enquanto um laço só são 2 × 10⁵ (na hora). A tabela conta os passos conforme n dobra: um laço dobra, um laço dentro de outro quadruplica.

A **ordenação** põe valores iguais ou próximos lado a lado, então uma passada consegue comparar vizinhos. **Dois ponteiros** andam por um array ordenado das duas pontas, ou como o começo e o fim de uma janela, cada um num sentido só, então a busca por pares é O(n) em vez de O(n²). Aqui, existe um par que soma o alvo?

<!-- readings -->

## 1. Um limite de tempo é um orçamento

```java
for (int n = 1000; n <= 16000; n *= 2) {
    long um = 0;
    long aninhado = 0;
    for (int i = 0; i < n; i++) {
        um++;
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            aninhado++;
        }
    }
    IO.println(String.format("n = %,6d   um laço: %,7d   laço dentro de laço: %,12d", n, um, aninhado));
}
```

🧪 **Experimente:** estime os segundos do laço aninhado em n = 200.000 usando 10⁸ passos por segundo. Que limites deixam o O(n²) aceitável?

## Pratique

- Ingressos repetidos
- Limitador de requisições
