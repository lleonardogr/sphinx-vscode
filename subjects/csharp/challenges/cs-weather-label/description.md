# Weather Label (Ternary)

The **ternary operator** picks one of two values in a single expression:

```csharp
string result = condition ? valueIfTrue : valueIfFalse;
```

Read a temperature in °C and print a label:

| Temperature | Label |
|-------------|-------|
| above 30 | `Hot` |
| below 10 | `Cold` |
| otherwise (10 to 30) | `Mild` |

**Use the ternary operator, without `if`.** You can nest one ternary inside another.

**Input**

An integer temperature.

**Output**

`Hot`, `Cold` or `Mild`.

**Things to know**

- `condition ? a : b` is an expression: it gives `a` when the condition is true and `b` otherwise, so it can go straight into a variable or a `Console.WriteLine`.
- `int.Parse(Console.ReadLine())` reads the temperature as an `int`.
