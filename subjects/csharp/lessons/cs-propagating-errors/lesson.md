## In short

A method can catch a low-level exception and throw one of its own with a clearer message, so the caller has a single kind of error to handle. `checked(a * b)` makes integer overflow throw an `OverflowException` instead of silently wrapping around.

<!-- readings -->

## 1. Turning errors into your own

```csharp
foreach (var (a, op, b) in new[] { (7, "+", 5), (65536, "*", 32768), (9, "/", 0), (2, "^", 3) })
{
    try
    {
        Console.WriteLine($"{a} {op} {b} = {Calculate(a, op, b)}");
    }
    catch (CalculatorException e)
    {
        Console.WriteLine($"Error: {e.Message}");
    }
}

int Calculate(int a, string op, int b)
{
    try
    {
        return op switch
        {
            "+" => checked(a + b),
            "*" => checked(a * b),
            "/" => a / b,
            _ => throw new CalculatorException($"unknown operator {op}"),
        };
    }
    catch (DivideByZeroException)
    {
        throw new CalculatorException("division by zero");
    }
    catch (OverflowException)
    {
        throw new CalculatorException("overflow");
    }
}

class CalculatorException(string message) : Exception(message);
```

🧪 **Try it:** remove `checked` from the multiplication: what does `65536 * 32768` give now?

## Practice

- Robust Calculator
