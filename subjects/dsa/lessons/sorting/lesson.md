## In short

Sorting makes data easy to search, group and compare, and the main O(n log n) sorts use one of two ideas.

**Merge sort** merges sorted runs. Merging two sorted lists takes one comparison per value taken, so a pass over n values costs about n. Start with runs of 1 and double their size every pass: after log₂ n passes there is one sorted run, for O(n log n) in total, always.

![Merge sort's passes on 8 values](passes.svg)

**Quicksort** picks a pivot, moves smaller values to its left and bigger ones to its right (a **partition**), then sorts each side. It is O(n log n) on average, but a bad pivot every time, such as the first element of a sorted array, makes it O(n²).

When the values are small whole numbers, such as scores from 0 to 100, **counting sort** doesn't compare at all: it counts how often each value appears, in O(n + k) for k possible values.

In Java, `Arrays.sort` on an `int[]` uses a quicksort, and on objects a merge sort driven by a **comparator**, such as `Comparator.comparingInt(Meeting::start)`. That sort is **stable**: equal elements keep their order.

Watch out: a comparator written as `a - b` can overflow. Use `Integer.compare(a, b)`.

<!-- readings -->

![Merging 2 5 8 with 1 6 9: the smaller front value goes out each time, giving 1 2 5 6 8 9](merge-steps.svg)

## 1. Why O(n log n) matters

```java
int n = 20_000;
int[] a = new Random(2).ints(n, 0, 1_000_000).toArray();
int[] b = a.clone();

long start = System.nanoTime();
for (int i = 0; i < n; i++) { // selection sort
    int min = i;
    for (int j = i + 1; j < n; j++) {
        if (a[j] < a[min]) {
            min = j;
        }
    }
    int t = a[i];
    a[i] = a[min];
    a[min] = t;
}
long middle = System.nanoTime();
Arrays.sort(b);
long end = System.nanoTime();

IO.println("selection sort: " + (middle - start) / 1_000_000 + " ms");
IO.println("Arrays.sort:    " + (end - middle) / 1_000_000 + " ms");
IO.println("same result: " + Arrays.equals(a, b));
```

🧪 **Try it:** halve n: how much faster does selection sort get, and Arrays.sort? Why does one change four times and the other about two?

## Practice

- Merge Trace
- Ranking Distance
