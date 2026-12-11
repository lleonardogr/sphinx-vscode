## In short

`a && b` is true only when **both** are; `a || b` when **at least one** is; `!a` flips a `bool`. C# stops early: in `x != 0 && 10 / x > 1`, the division never runs when `x` is 0 (short-circuit). Use parentheses to make the order clear.

<!-- readings -->

## 1. &&, || and !

```csharp
int year = 1900;
bool leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
Console.WriteLine($"{year} leap: {leap}");
int x = 0;
Console.WriteLine(x != 0 && 10 / x > 1);   // the division is skipped
```

🧪 **Try it:** try 2000, 2024 and 2023. Then swap the sides of the `&&` in the last line and run with `x = 0`.

## Practice

- Largest of Three
- Leap Year
- Triangle Classifier
- Shipping Cost
