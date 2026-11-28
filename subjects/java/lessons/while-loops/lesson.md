## In short

A **while** loop repeats as long as its condition is true, checking it before each round. Use it when you don't know how many rounds it takes. `do { … } while (condition);` checks **after** the body, so the body runs at least once.

```java
void main() {
    int n = Integer.parseInt(IO.readln());   // say 472
    while (n > 0) {
        IO.println("digit " + n % 10);
        n /= 10;                             // drop the last digit
    }
    int tries = 0;
    do {
        tries++;
    } while (tries < 3);
    IO.println(tries + " tries");
}
```

`break` leaves a loop at once; `continue` skips to the next round.

**Watch out:** something inside the loop must change the condition, or it never ends.

<!-- readings -->
