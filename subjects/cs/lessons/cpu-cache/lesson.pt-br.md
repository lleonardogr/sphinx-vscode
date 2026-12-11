## Em resumo

A CPU só entende seu próprio código de máquina. O Java acrescenta um passo no meio: o `javac` compila seu código para **bytecode**, igual em todo computador, e a **JVM** o executa. Enquanto o programa roda, o compilador JIT da JVM transforma as partes que mais rodam em código de máquina de verdade para a sua CPU, e por isso um laço costuma ficar mais rápido depois das primeiras voltas.

A RAM é cerca de 100 vezes mais lenta que a CPU, então os processadores guardam os dados usados há pouco em **caches**, pequenos e rápidos. Um **acerto** (o dado está no cache) leva cerca de 1 ns; uma **falha** espera cerca de 100 ns pela RAM. Uma falha traz um bloco inteiro de bytes vizinhos, então ler um array **em ordem** aproveita cada byte de cada bloco. Os dois laços abaixo somam os mesmos números, em duas ordens:

<!-- readings -->

## 1. Caches: por que a ordem importa

```java
int n = 4000;
int[][] grid = new int[n][n];
for (int[] row : grid) {
    Arrays.fill(row, 1);
}

long start = System.nanoTime();
long byRows = 0;
for (int r = 0; r < n; r++) {
    for (int c = 0; c < n; c++) {
        byRows += grid[r][c];
    }
}
long middle = System.nanoTime();
long byColumns = 0;
for (int c = 0; c < n; c++) {
    for (int r = 0; r < n; r++) {
        byColumns += grid[r][c];
    }
}
long end = System.nanoTime();

IO.println("linha por linha:    " + (middle - start) / 1_000_000 + " ms (soma " + byRows + ")");
IO.println("coluna por coluna:  " + (end - middle) / 1_000_000 + " ms (soma " + byColumns + ")");
```

🧪 **Experimente:** rode duas vezes: as somas são iguais, mas qual ordem é mais rápida, e quanto? Tente `n = 500`: a diferença diminui? (Uma grade pequena cabe no cache.)

## Pratique

- Simulador de cache
- CPU minúscula
