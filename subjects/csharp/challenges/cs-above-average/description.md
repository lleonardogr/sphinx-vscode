# Above Average (foreach)

The **`foreach` loop** visits every element of an array or collection without an index:

```csharp
foreach (int number in numbers)
{
    // number is each element in turn
}
```

Read a list of numbers, then print their **average** (two decimal places) and how many numbers are **strictly above** the average.

**Use a `foreach` loop.** You'll need to go through the numbers twice: once for the average, and once to count.

**Input**

- Line 1: the number of values `n` (1 ≤ n ≤ 100)
- Line 2: `n` integers separated by single spaces

**Output**

```
Average: 3.00
Above average: 2
```

**Things to know**

- `(double)sum / n` divides with decimals; `sum / n` with two ints would drop them.
- `{average:F2}` prints two decimals.
- The `foreach` variable is a copy of each element: changing it doesn't change the array.
