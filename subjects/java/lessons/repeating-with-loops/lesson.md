## In short

A **for** loop repeats a block a known number of times. It has three parts: a start that creates the counter, a condition checked **before** each round, and an update run **after** each round.

```java
void main() {
    int n = Integer.parseInt(IO.readln());
    int total = 0;
    for (int i = 1; i <= n; i++) {
        total += i;
    }
    IO.println("1 + … + " + n + " = " + total);
    for (int i = 10; i > 0; i -= 3) {
        IO.print(i + " ");
    }
    IO.println();
}
```

A variable created **before** the loop, like `total`, keeps its value from round to round.

**Watch out:** `for (int i = 0; i < 5; i++)` runs 5 times, with `i` from 0 to 4. With `<=` it runs 6.

<!-- readings -->
