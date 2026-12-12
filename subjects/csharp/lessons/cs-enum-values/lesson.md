## In short

An **enum** names a fixed set of values: `enum Day { Mon, Tue, … }`. Each value is a number underneath (0, 1, 2… unless you choose), so `(int)Coin.Dime` can carry meaning, like its cents. `Enum.GetValues<Coin>()` lists them in order, `ToString()` gives the name, and `Enum.Parse<Coin>("Dime")` reads one from text.

<!-- readings -->

## 1. Enums

```csharp
Coin[] pocket = { Coin.Dime, Coin.Penny, Coin.Dime, Coin.Quarter };
int total = 0;
foreach (Coin c in pocket) total += (int)c;
Console.WriteLine($"{total} cents");
foreach (Coin c in Enum.GetValues<Coin>())
{
    Console.Write($"{c}={(int)c} ");
}
Console.WriteLine();
Console.WriteLine(Enum.Parse<Coin>("Nickel") == Coin.Nickel);

enum Coin { Penny = 1, Nickel = 5, Dime = 10, Quarter = 25 }
```

🧪 **Try it:** switch on a coin to print its color (copper or silver). What does `(Coin)7` print?

## Practice

- Coins (enum)
