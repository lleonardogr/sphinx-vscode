## In short

Two patterns come up all the time. **Neighbours:** compare `a[i]` with `a[i - 1]`, starting at `i = 1` so `i - 1` exists. **A flag:** a `boolean` that starts `false` and turns `true` when you find what you're looking for.

An array lives in the heap, and the variable holds an arrow to it. So `int[] b = a;` doesn't copy the values: `a` and `b` are **the same array**, and a change through one shows through the other. `a.clone()` makes a real copy. For the same reason, `==` asks whether two arrays are the same object; `Arrays.equals(a, b)` compares the values.

<!-- readings -->

![An array lives in the heap; assigning it to another variable shares it, while clone makes a separate copy](array-memory-steps.svg)

## 1. Neighbours and flags

```java
int[] steps = {4000, 6500, 6200, 9000, 12000};
for (int i = 1; i < steps.length; i++) {
    int change = steps[i] - steps[i - 1];
    IO.println("Day " + (i + 1) + ": " + (change >= 0 ? "+" : "") + change);
}

boolean over10k = false;
for (int s : steps) {
    if (s > 10000) {
        over10k = true;
    }
}
IO.println("Any day over 10,000? " + over10k);
```

🧪 **Try it:** start the first loop at `i = 0` and read the exception. Then use the flag idea to check whether **every** day was over 3,000 (start it at `true`).

### Try a new case

Predict the array after the swap. Extend it to swap both outer pairs of a four-element array, then try an array with an odd length.

```java
int[] a = {2, 4, 6, 8};
int last = a.length - 1;
int saved = a[0];
a[0] = a[last];
a[last] = saved;
IO.println(Arrays.toString(a));
```

## Practice

- Reverse an Array
- Second Largest
- Rotate an Array
