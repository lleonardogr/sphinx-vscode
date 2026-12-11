## In short

`throw new SomeException("message")` stops the method right there. The exception travels up through every method that called it, ending each one, until a `try` with a matching `catch` handles it, as the slides show. Pick a type that says what went wrong: `ArgumentException` for a bad argument, `InvalidOperationException` for "not now".

<!-- readings -->

![Withdraw throws, so it ends; Transfer has no catch, so it ends too; main has a catch, handles the exception and goes on](throw-up-the-stack-steps.svg)

## 1. throw

```csharp
foreach (string text in new[] { "25", "130" })
{
    try
    {
        Console.WriteLine($"accepted {ParseAge(text)}");
    }
    catch (ArgumentException e)
    {
        Console.WriteLine(e.Message);
    }
}

int ParseAge(string text)
{
    int age = int.Parse(text);
    if (age < 0 || age > 120)
    {
        throw new ArgumentException($"Out of range: {age}");
    }
    return age;
}
```

🧪 **Try it:** add `"abc"` to the array: which exception is it, and why isn't it caught? Add a `catch` for it.

## Practice

- Insufficient Funds (Custom Exception)
