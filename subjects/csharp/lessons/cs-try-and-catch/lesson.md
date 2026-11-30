## In short

When something goes wrong at run time, C# **throws an exception**; if nothing catches it, the program stops. Code that may fail goes in `try`; a `catch` block for that exception type handles the problem, and the program continues after it.

```csharp
string[] inputs = { "12", "abc", "99999999999" };
foreach (string text in inputs)
{
    try
    {
        int n = int.Parse(text);
        Console.WriteLine($"ok: {n}");
    }
    catch (FormatException)
    {
        Console.WriteLine($"not a number: {text}");
    }
    catch (OverflowException)
    {
        Console.WriteLine($"too big: {text}");
    }
}
```

`finally` runs whether or not something failed. `int.TryParse` avoids the exception when bad input is normal.

**Watch out:** catch the specific exceptions you expect, not every `Exception`, or real bugs get hidden.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `ArithmeticException` (division by zero) | `DivideByZeroException` |
| `NumberFormatException` | `FormatException`, or `OverflowException` for numbers too big |
| `catch (A | B e)` | `catch (Exception e) when (e is A or B)` |
| `e.getMessage()` | `e.Message` |
| `ArrayIndexOutOfBoundsException` | `IndexOutOfRangeException` |
