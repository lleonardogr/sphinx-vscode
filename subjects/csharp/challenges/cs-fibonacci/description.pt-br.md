# Fibonacci (memoização)

Na **sequência de Fibonacci**, cada número é a soma dos dois anteriores:

```
0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, …
```

Então `fib(0) = 0`, `fib(1) = 1`, e `fib(n) = fib(n − 1) + fib(n − 2)`. Escreva `Fib` de forma recursiva, e rápida o bastante para `n = 90`.

**Entrada**

Um número inteiro `n` (0 ≤ n ≤ 90).

**Saída**

`F(10) = 55`

**O que você precisa saber**

- A recursão simples chama `Fib(n - 2)` de dois lugares, então o trabalho dobra a cada nível.
- **Memoização**: um array declarado antes do método, `long[] memo = new long[91];`, guarda as respostas; o método o usa porque funções locais enxergam as variáveis em volta.
- `Fib(90)` é cerca de 2,9 × 10¹⁸, que cabe num `long`.
