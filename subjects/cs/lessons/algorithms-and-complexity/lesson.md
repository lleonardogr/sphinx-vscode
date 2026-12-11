## In short

An **algorithm** is a finite list of precise steps that solves a problem, and the same problem usually has several. To find a number in a list, **linear search** checks the items one by one: up to n steps. If the list is **sorted**, **binary search** checks the middle and throws away half each time: about log₂ n steps. The slides play a guessing game.

To compare algorithms, count **steps**, not seconds, and describe how they grow with the input size n. **Big O** keeps only the fastest-growing part: 3n + 5 steps is O(n), n² + 100n is O(n²). Constants matter less and less as n grows, while the shape of the growth decides everything.

<!-- readings -->

![Finding 37 between 1 and 100 by always guessing the middle: 50, 25, 37, three steps instead of 37](guess-steps.svg)

## 1. Linear and binary search

```java
for (long n = 10; n <= 10_000_000_000L; n *= 10) {
    int halvings = 0;
    for (long left = n; left > 1; left /= 2) {
        halvings++;
    }
    IO.println(String.format("%,16d items: about %2d steps", n, halvings));
}
```

🧪 **Try it:** ten billion items in about 33 steps: how many steps would linear search need in the worst case?

## Practice

- Search Steps
