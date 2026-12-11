## In short

You can usually read Big O from the loops: one loop over the input is O(n), a loop inside a loop is O(n²), and a loop that halves (or doubles) a value is O(log n). **Selection sort**, which finds the smallest remaining number n times, is O(n²); the best general sorts are O(n log n).

At a billion steps per second, sorting a million numbers in O(n log n) takes a fraction of a second; in O(n²), over 15 minutes. For big inputs, a better algorithm beats a faster computer.

- **Binary search on unsorted data** gives wrong answers without any error.
- **Counting seconds instead of steps:** times depend on the machine; growth doesn't.
- **Ignoring hidden loops:** `list.contains(x)` inside a loop is a loop inside a loop.
- **Thinking constants never matter:** for small n, a simple O(n²) can beat a complex O(n log n).

<!-- readings -->

## 1. Reading Big O from loops

```java
int n = 1000;
long one = 0, nested = 0, halving = 0;
for (int i = 0; i < n; i++) one++;
for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) nested++;
for (int i = n; i > 1; i /= 2) halving++;
IO.println("one loop: " + one + ", nested: " + nested + ", halving: " + halving);
```

🧪 **Try it:** double n to 2000 and predict each count first: which one doubles, which one quadruples, and which one grows by just 1?

## Practice

- Selection Sort Trace
- Fast Power
- Pair Sum: Slow and Fast
