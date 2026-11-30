## In short

A **method** is a named block of code. Its signature says what it returns, its name and its parameters; `return` hands a value back. In a file with top-level statements, methods (called **local functions**) can go after the code that calls them, and C# names them in PascalCase.

```csharp
Console.WriteLine(Square(4));             // 16
Console.WriteLine(Greet("Ana"));          // Hi, Ana!

int Square(int n)
{
    return n * n;
}

string Greet(string name, string greeting = "Hi") => $"{greeting}, {name}!";
```

`void` methods return nothing. A parameter with `= value` can be left out, and `=>` writes a one-expression body.

**Watch out:** a parameter is a **copy**: changing it inside the method doesn't change the caller's variable.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `int square(int n) { … }` (camelCase) | `int Square(int n) { … }` (PascalCase) |
| methods before `main` | local functions after the top-level statements |
| no default parameter values (overload instead) | `string greeting = "Hi"` |
| no `ref`: arguments are always copies | `ref int n` changes the caller's variable |
