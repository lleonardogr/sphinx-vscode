## In short

A loop can sit inside another. For **each** round of the outer loop, the inner loop runs **all** its rounds, so with 3 rows and 4 columns the inner body runs 3 × 4 = 12 times. The inner loop can depend on the outer counter, which draws triangles and stairs.

```java
void main() {
    for (int row = 1; row <= 3; row++) {
        for (int col = 1; col <= row; col++) {
            IO.print("*");
        }
        IO.println();
    }
    boolean found = false;
    for (int a = 1; a <= 9 && !found; a++) {
        for (int b = a; b <= 9; b++) {
            if (a * b == 24 && a + b == 10) {
                IO.println(a + " and " + b);
                found = true;
                break;
            }
        }
    }
}
```

**Watch out:** `break` leaves only the **inner** loop. To stop both, use a flag, as above, or a labeled break.

<!-- readings -->
