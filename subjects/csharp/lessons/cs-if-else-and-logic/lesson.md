## In short

A **condition** is an expression that is `true` or `false`: `age >= 18`, `x == y`, `name != ""`. `if` runs a block only when its condition is true; `else if` tries the next condition; `else` catches everything left.

```csharp
int score = 83;
if (score >= 90)
{
    Console.WriteLine("A");
}
else if (score >= 80)
{
    Console.WriteLine("B");
}
else
{
    Console.WriteLine("C or below");
}
bool leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
```

`&&` is "and", `||` is "or" and `!` is "not". Strings compare by their text with `==`.

**Watch out:** only the **first** true branch runs, so order the tests from the most specific to the most general.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `boolean` | `bool` |
| `a.equals(b)` to compare strings | `a == b` compares the text |
| `if (x > 0) { … } else { … }` | the same, braces usually on their own lines |
| prints `true` / `false` | prints `True` / `False` |
