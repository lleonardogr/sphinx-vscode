## In short

An array lives in the heap; the variable holds an arrow to it. `b = a` copies the arrow, so both names reach the same array, and passing an array to a method lets the method change it. `(int[])a.Clone()` makes a separate copy. The slides show both.

<!-- readings -->

![a points to an array; b = a makes b point to the same array, so b[0] = 99 changes what a sees; Clone makes a separate copy](array-reference-steps.svg)

## 1. Arrays are shared by reference

```csharp
int[] a = { 1, 2, 3 };
int[] b = a;
b[0] = 99;
Console.WriteLine(a[0]);
Double(a);
Console.WriteLine(string.Join(" ", a));

void Double(int[] values)
{
    for (int i = 0; i < values.Length; i++) values[i] *= 2;
}
```

🧪 **Try it:** change `int[] b = a;` to `int[] b = (int[])a.Clone();` and predict the first line again.

### Try a new case

Predict the array after the swap. Extend it to swap both outer pairs of a four-element array, then try an array with an odd length.

```csharp
int[] a = {2, 4, 6, 8};
int last = a.Length - 1;
(a[0], a[last]) = (a[last], a[0]);
Console.WriteLine(string.Join(", ", a));
```

## Practice

- Reverse an Array
- Second Largest
- Rotate an Array
