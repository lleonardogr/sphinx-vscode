## In short

When the values are small whole numbers, such as scores from 0 to 100, **counting sort** doesn't compare at all: it counts how often each value appears, then writes them back in order, in O(n + k) for k possible values.

In Java, `Arrays.sort` on an `int[]` uses a quicksort, and on objects a merge sort driven by a **comparator**, such as `Comparator.comparingInt(String::length)`. That sort is **stable**: equal elements keep their order, so sorting by a second key and then the first gives both orders at once.

**Quicksort** picks a pivot, moves smaller values to its left and bigger ones to its right (a **partition**), then sorts each side. On average it is O(n log n), but a bad pivot every time, such as the first element of an already sorted array, makes it O(n²). Count the comparisons:

<!-- readings -->

## 1. Quicksort and bad pivots

```java
int n = 3000;
int[] random = new Random(3).ints(n, 0, 1_000_000).toArray();
quicksort(random, 0, n - 1);
IO.println(String.format("random: %,d comparisons", comparisons));

comparisons = 0;
int[] sorted = new int[n];
for (int i = 0; i < n; i++) {
    sorted[i] = i;
}
quicksort(sorted, 0, n - 1);
IO.println(String.format("sorted: %,d comparisons (n²/2 = %,d)", comparisons, (long) n * n / 2));
```

🧪 **Try it:** try n = 10,000 for the sorted array: what happens to the call stack? How would picking a random pivot help?

## Practice

- Exam Scores
- Calendar Merge
