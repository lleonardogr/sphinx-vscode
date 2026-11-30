## In short

A **linear search** checks each element in turn: simple, and it works on any array. To **swap** two elements you need a temporary variable. A **sort** repeats compare-and-swap steps until the array is in order; once it is, **binary search** finds a value by halving the search range at each step.

```java
void main() {
    int[] a = {42, 7, 19, 3};
    int target = 19;
    int at = -1;
    for (int i = 0; i < a.length; i++) {
        if (a[i] == target) {
            at = i;
            break;
        }
    }
    IO.println(target + " is at index " + at);
    int tmp = a[0];                    // swap the first and the last
    a[0] = a[3];
    a[3] = tmp;
    Arrays.sort(a);                    // the library's sort
    IO.println(Arrays.toString(a) + ", 19 at " + Arrays.binarySearch(a, 19));
}
```

**Watch out:** binary search on an unsorted array gives wrong answers, without any error.

<!-- readings -->
