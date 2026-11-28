## In short

`+ - * /` work as in math, with `*` and `/` before `+` and `-`. Between two `int`s, `/` keeps only the whole part and `%` gives the remainder. `Console.ReadLine()` reads a line as **text**; `int.Parse` and `double.Parse` turn it into a number.

```csharp
int minutes = int.Parse(Console.ReadLine());     // say 135
Console.WriteLine($"{minutes / 60}h {minutes % 60}min");
double bill = double.Parse(Console.ReadLine());  // say 100
double each = bill / 3;
Console.WriteLine($"{each:F2} each");            // 33.33 each
Console.WriteLine($"{Math.Round(each)} rounded");
```

`{x:F2}` shows 2 decimals; `Math.Round` rounds to the nearest whole number, and a value exactly halfway goes to the **even** one (2.5 becomes 2).

**Watch out:** `7 / 2` is `3`, not `3.5`. Write `7 / 2.0` when you need the decimals.

<!-- readings -->
