## In short

**Binary search** does more than find one value. In sorted data it finds **boundaries**, such as the first index whose value is ≥ x (the **lower bound**), and two boundaries count everything in a range. The slides follow `lo` and `hi`; `hi` here is one past the last index, and that choice is kept everywhere.

Binary search can also search for an **answer**. When "does c work?" is no up to some value and yes from there on, binary search finds that first yes in about 30 checks, even between 1 and 10⁹. Here: the smallest x whose square reaches a target.

<!-- readings -->

![Binary search for 7 in a sorted array: each check halves the range until 7 is found at index 4](binary-search-steps.svg)

## 1. Binary search for boundaries

```java
int[] a = {2, 4, 4, 4, 7, 9};
IO.println("first >= 4: index " + lowerBound(a, 4));
IO.println("first > 4:  index " + lowerBound(a, 5)); // "first > 4" is "first >= 5"
IO.println("how many 4s: " + (lowerBound(a, 5) - lowerBound(a, 4)));
IO.println("first >= 10: index " + lowerBound(a, 10) + " (past the end)");
// Try it: how many values are between 3 and 8, inclusive?
```

🧪 **Try it:** how many values are between 3 and 8, inclusive? (Two lower bounds: of 3 and of 9.)

## Practice

- Log Window
- Truck Capacity
