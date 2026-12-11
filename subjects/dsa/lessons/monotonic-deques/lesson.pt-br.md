## Em resumo

Um **deque monotônico** faz o mesmo para uma janela deslizante: a frente dele é sempre o máximo da janela. Valores que nunca mais podem ser o máximo saem pelo fim; valores que escorregam para fora da janela saem pela frente. Cada índice entra e sai uma vez, então o máximo de todas as janelas custa O(n) no total.

Duas pilhas, uma para números e outra para operadores, calculam expressões como `2 + 3 * 4` com a precedência certa: antes de empilhar um operador, aplique os que estão na pilha e que ligam pelo menos tão forte quanto ele.

- **`pop()` num `ArrayDeque` vazio** lança uma exceção, enquanto `poll()` devolve `null`.
- **Usar `Stack` ou `LinkedList`:** o `ArrayDeque` é mais rápido tanto para pilhas quanto para filas.
- **Confundir as pontas:** `push`/`pop` trabalham na frente, `offer` põe no fim.
- **Guardar valores quando você precisa de posições:** janelas deslizantes precisam de índices para saber o que saiu da janela.

<!-- readings -->

## 1. Um deque monotônico para janelas deslizantes

```java
int[] temps = {3, 8, 2, 5, 7, 1, 4};
int k = 3;
Deque<Integer> dq = new ArrayDeque<>();   // índices; os valores diminuem da frente para o fim
for (int i = 0; i < temps.length; i++) {
    while (!dq.isEmpty() && temps[dq.peekLast()] <= temps[i]) dq.pollLast();
    dq.offerLast(i);
    if (dq.peekFirst() <= i - k) dq.pollFirst();   // escorregou para fora da janela
    if (i >= k - 1) IO.println("janela terminando em " + i + ": máx " + temps[dq.peekFirst()]);
}
```

🧪 **Experimente:** tente k = 2 e k = 7. Por que o deque guarda índices e não valores?

## Pratique

- Pico de carga
- Calculadora
