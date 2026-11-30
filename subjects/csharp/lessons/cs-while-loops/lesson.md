## In short

`while (condition)` repeats as long as the condition is true, testing it **before** each round: use it when you don't know how many rounds there will be. `do { … } while (condition);` tests **after**, so the body runs at least once.

```csharp
int n = 1234, digits = 0;
while (n > 0)
{
    n /= 10;       // drop the last digit
    digits++;
}
Console.WriteLine(digits);   // 4
int number;
do
{
    number = int.Parse(Console.ReadLine());
} while (number != 0);
```

`break` leaves a loop at once; `continue` skips to the next round.

**Watch out:** something inside the loop must change the condition, or it never stops.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `while (n > 0) { … }` | `while (n > 0) { … }` (the same) |
| `do { … } while (x != 0);` | `do { … } while (x != 0);` (the same) |
| `break` / `continue` | `break` / `continue` |
