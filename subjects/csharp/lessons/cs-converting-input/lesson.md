## In short

Changing a variable based on its own value is so common that C# has shortcuts: `total += 5` means `total = total + 5` (also `-=`, `*=`, `/=`), and `count++` adds 1 (`count--` subtracts 1).

`Math` holds ready-made calculations: `Math.Pow(a, b)`, `Math.Sqrt(x)`, `Math.Abs(x)`, `Math.Max` and `Math.Min`. **`Math.Round`** has a surprise: a value exactly halfway goes to the **even** neighbour, so `Math.Round(2.5)` is 2 and `Math.Round(3.5)` is 4 ("banker's rounding"). For school rounding, write `Math.Round(x, MidpointRounding.AwayFromZero)`. `Math.Round(x, 2)` rounds to 2 decimals.

<!-- readings -->

## 1. Shortcuts: +=, ++ and --

```csharp
int total = 10;
total += 5;
total *= 2;
int count = 0;
count++;
count++;
count--;
Console.WriteLine($"{total} {count}");
```

🧪 **Try it:** predict the two numbers first. Then add `total /= 4;` and print it: is the result a whole number?

### Try a new case

A group shares 17 coins among five people. Predict the quotient and remainder, then change the number of people. What must stay true about the two results?

```csharp
int coins = 17, people = 5;
int each = coins / people, left = coins % people;
Console.WriteLine(each * people + left == coins);
```

## Practice

- Celsius to Fahrenheit
- Time Converter
- Split the Bill
