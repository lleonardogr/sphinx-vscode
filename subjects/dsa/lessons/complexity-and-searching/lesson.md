## In short

A computer does roughly **10⁸ simple steps per second**, so read the input limits before writing code. With n up to 200,000, a loop over all pairs is 4 × 10¹⁰ steps (minutes), while one loop is 2 × 10⁵ (instant). The table counts the steps as n doubles: one loop doubles, a loop in a loop quadruples.

**Sorting** puts equal or close values side by side, so one pass can compare neighbours. **Two pointers** walk a sorted array from both ends, or as the start and end of a window, each moving one way only, so the pair search is O(n) instead of O(n²). Here, is there a pair that adds up to the target?

<!-- readings -->

## 1. A time limit is a budget

```java
for (int n = 1000; n <= 16000; n *= 2) {
    long one = 0;
    long nested = 0;
    for (int i = 0; i < n; i++) {
        one++;
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            nested++;
        }
    }
    IO.println(String.format("n = %,6d   one loop: %,7d   loop in a loop: %,12d", n, one, nested));
}
```

🧪 **Try it:** estimate the seconds for the nested loop at n = 200,000 using 10⁸ steps per second. Which limits make O(n²) acceptable?

## Practice

- Repeated Tickets
- Rate Limiter
