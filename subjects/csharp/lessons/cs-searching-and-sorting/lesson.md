## In short

**Bubble sort** walks the array swapping neighbours that are out of order; each pass pushes the biggest remaining value to the end, and a pass with no swaps means it is sorted. **Binary search** finds a value in a **sorted** array by looking at the middle and throwing away the half that can't hold it.

```csharp
int[] a = { 5, 1, 4, 2 };
for (int pass = 0; pass < a.Length - 1; pass++)
    for (int j = 0; j < a.Length - 1 - pass; j++)
        if (a[j] > a[j + 1])
            (a[j], a[j + 1]) = (a[j + 1], a[j]);   // swap
int low = 0, high = a.Length - 1, target = 4;
while (low <= high)
{
    int mid = (low + high) / 2;
    if (a[mid] == target) break;
    if (a[mid] < target) low = mid + 1; else high = mid - 1;
}
```

**Watch out:** binary search only works on sorted data.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `int t = a[j]; a[j] = a[j+1]; a[j+1] = t;` | `(a[j], a[j + 1]) = (a[j + 1], a[j]);` (a tuple swap) |
| `Arrays.sort(a)` | `Array.Sort(a)` |
| `Arrays.binarySearch(a, x)` | `Array.BinarySearch(a, x)` |
