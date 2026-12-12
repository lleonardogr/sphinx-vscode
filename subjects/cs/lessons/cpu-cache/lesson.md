## In short

The CPU only understands its own machine code. Java adds a middle step: `javac` compiles your code into **bytecode**, the same for every computer, and the **JVM** runs it. While the program runs, the JVM's JIT compiler turns the parts that run most into real machine code for your CPU, which is why a loop often gets faster after its first rounds.

RAM is about 100 times slower than the CPU, so processors keep recently used data in small, fast **caches**. A **hit** (the data is in the cache) takes about 1 ns; a **miss** waits about 100 ns for RAM. A miss brings a whole block of neighbouring bytes, so reading an array **in order** uses every byte of each block. The two loops below add the same numbers, in two orders:

<!-- readings -->

## 1. Caches: why order matters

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

IO.println("row by row:       " + (middle - start) / 1_000_000 + " ms (sum " + byRows + ")");
IO.println("column by column: " + (end - middle) / 1_000_000 + " ms (sum " + byColumns + ")");
```

🧪 **Try it:** run it twice: the sums are equal, but which order is faster, and by how much? Try `n = 500`: does the gap shrink? (A small grid fits in the cache.)

## Practice

- Cache Simulator
- Tiny CPU
