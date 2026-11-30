## In short

A C# program can be just its statements, run from top to bottom: no class or `Main` method needed. `Console.WriteLine(...)` prints and ends the line. A **variable** is a named box for a value, and its **type** says what fits in it: `int` (whole numbers), `double` (decimals), `string` (text), `bool` (true or false), `char` (one character).

```csharp
string name = "Ada";
int year = 1815;
double height = 1.65;
Console.WriteLine("Hi, " + name + "!");
Console.WriteLine($"{name} was born in {year} and was {height} m tall");
year = year + 200;
var next = year + 1;          // var: the type (int) comes from the value
Console.WriteLine(next);
```

An interpolated string, `$"…"`, puts values inside the text in braces.

**Watch out:** a variable is created once, with its type (`int year = 1815;`); after that, use only its name (`year = 2015;`).

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `System.out.println(x);` or `IO.println(x);` | `Console.WriteLine(x);` |
| `String name = "Ada";` | `string name = "Ada";` |
| `boolean ok = true;` | `bool ok = true;` |
| `"Total: " + total` | `$"Total: {total}"` |
| `"%.2f".formatted(x)` | `$"{x:F2}"` |
| `void main() { … }` | just the statements (top-level) |
