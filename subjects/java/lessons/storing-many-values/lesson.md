## In short

`steps.length` is the size (no parentheses, unlike a String's `length()`). `Arrays.toString(steps)` turns the array into readable text.

Each value has an **index**, from **0** to `length - 1`. `ages[0]` is the first value, and `ages[ages.length - 1]` the last. Use it like a variable: read it, or put a new value in it with `=`. An index outside that range stops the program with an `ArrayIndexOutOfBoundsException`.

<!-- readings -->

## 1. An array: many values under one name

```java
int[] steps = new int[7];
int[] ages = {15, 17, 16};
String[] names = {"Ana", "Bia", "Caio"};
IO.println(Arrays.toString(steps) + " has " + steps.length + " values");
IO.println(Arrays.toString(ages));
IO.println(Arrays.toString(names));
IO.println(ages);   // printing the array itself: just a code, not the values
```

🧪 **Try it:** create a `double[]` with 3 prices and print it. What do the empty boxes of `new String[3]` hold? (`null`: no text yet.)

## Practice

- Array Sum
- Largest and Smallest
- Count Occurrences
- Above Average (for-each)
