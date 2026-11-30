# Max of Three (Method)

A **method** is a named piece of code you can call again and again. Write the method `Max`, which receives three whole numbers and **returns** the biggest one.

```csharp
int Max(int a, int b, int c)
```

The code that reads the input is ready: it reads `t` lines with three numbers each and prints `Max: ` followed by what your method returns.

**Input**

- Line 1: `t`, the number of lines that follow
- Then `t` lines with three integers `a b c`

**Output**

`Max: x` for each line.

**Things to know**

- A method declares what it returns (`int`), its name and its parameters: `int Max(int a, int b, int c)`.
- `return value;` ends the method and hands the value back to whoever called it.
- In a file with top-level statements, methods (called *local functions*) can go after the statements that use them. C# names them in PascalCase: `Max`, not `max`.
