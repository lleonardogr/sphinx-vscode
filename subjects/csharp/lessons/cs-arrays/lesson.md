## In short

An **array** holds a fixed number of values of one type, side by side. `numbers[i]` reads or writes the element at index `i`, from `0` to `numbers.Length - 1`. A new `int[]` starts full of zeros.

```csharp
int[] numbers = { 4, 8, 15, 16 };
int[] scores = new int[3];        // 0 0 0
scores[0] = 10;
int sum = 0;
foreach (int n in numbers)
{
    sum += n;
}
Console.WriteLine(sum);                       // 43
Console.WriteLine(string.Join(" ", numbers)); // 4 8 15 16
```

Use `for` when you need the index, `foreach` when you only need the values.

**Watch out:** `int[] b = a;` doesn't copy the array: `a` and `b` are two names for the same one.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `int[] a = new int[3];` | `int[] a = new int[3];` (the same) |
| `a.length` | `a.Length` |
| `Arrays.toString(a)` | `string.Join(" ", a)` |
| `Arrays.sort(a)` | `Array.Sort(a)` |
| `ArrayIndexOutOfBoundsException` | `IndexOutOfRangeException` |
