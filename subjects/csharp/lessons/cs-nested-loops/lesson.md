## In short

For every round of the outer loop, the inner loop starts over and runs to the end. With 3 rows and 4 columns, the inner body runs 12 times. The slides show a triangle, where the inner limit grows with the row.

<!-- readings -->

![For each row, the inner loop prints row stars: 1, then 2, then 3, six stars in all](nested-loops-steps.svg)

## 1. Rows and columns

```csharp
for (int row = 1; row <= 3; row++)
{
    for (int col = 1; col <= 4; col++)
    {
        Console.Write($"{row * col,4}");
    }
    Console.WriteLine();
}
```

🧪 **Try it:** change the inner limit to `col <= row`, then to `col <= 4 - row`. `{x,4}` pads each number to 4 columns: try `{x,2}`.

## Practice

- Multiplication Table
- Number Pyramid
