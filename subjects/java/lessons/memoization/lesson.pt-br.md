## Em resumo

Um método recursivo que faz **duas** chamadas se ramifica como uma árvore, e os mesmos problemas menores são resolvidos de novo e de novo: o tempo pode explodir. A **memoização** guarda cada resposta na primeira vez que ela é calculada, num map ou num array, e consulta antes de calcular de novo.

```java
Map<Integer, Long> memo = new HashMap<>();

long ways(int n) {                       // jeitos de subir n degraus, de 1 ou de 3
    if (n < 0) {
        return 0;
    }
    if (n == 0) {
        return 1;
    }
    if (memo.containsKey(n)) {
        return memo.get(n);              // já calculado
    }
    long result = ways(n - 1) + ways(n - 3);
    memo.put(n, result);
    return result;
}

void main() {
    IO.println(ways(60));
}
```

**Cuidado:** a memoização só ajuda quando as mesmas chamadas se repetem; um método que faz uma chamada por vez não ganha nada com ela.

<!-- readings -->
