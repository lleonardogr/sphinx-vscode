## In short

C# does arithmetic like a calculator: `+`, `-`, `*` (times) and `/` (divided by). As in math, `*` and `/` come **before** `+` and `-`, and parentheses change the order: `2 + 3 * 4` is `14`, while `(2 + 3) * 4` is `20`.

When **both** sides of `/` are `int`s, the result is an `int` too, and the decimals are **dropped**: `17 / 6` is `2`. The other half is `%`, the **remainder**: `17 % 6` is `5`. To keep the decimals, make one side a `double`: `17 / 6.0`, or `(double)a / b` with variables. The slides follow it.

<!-- readings -->

![17 / 6 is 2 full boxes, 17 % 6 is the 5 left over (6 × 2 + 5 = 17), and 17 / 6.0 keeps the decimals: 2.8333](division-steps.svg)

## 1. Arithmetic and the order of operations

```csharp
Console.WriteLine(2 + 3 * 4);
Console.WriteLine((2 + 3) * 4);
Console.WriteLine(10 - 4 - 3);    // left to right: (10 - 4) - 3
double width = 2.5;
double height = 4;
Console.WriteLine($"Area: {width * height}");
```

🧪 **Try it:** predict `10 - (4 - 3)` before running. Then compute the average of 6, 7 and 9: where do the parentheses go?

## Practice

- Arithmetic Operators
- Rectangle Area and Perimeter
