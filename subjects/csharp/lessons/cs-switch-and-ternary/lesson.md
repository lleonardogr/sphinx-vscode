## In short

When one value decides between many cases, a **switch** is clearer than a long `else if` chain. A **switch expression** gives a value: the tested value comes first, then one arm per case, and `_` catches the rest. The **ternary operator** picks between two values: `condition ? ifTrue : ifFalse`.

```csharp
string name = day switch
{
    1 => "Monday",
    6 or 7 => "Weekend",
    _ => "Weekday",
};
string label = temp > 30 ? "Hot" : "Mild";
```

The older `switch` statement uses `case 1:` labels, and each case must end with `break`.

**Watch out:** a switch expression needs an arm for every value, so finish with `_ =>`.

<!-- readings -->

## Coming from Java?

The same idea, in each language:

| Java | C# |
|---|---|
| `switch (d) { case 1 -> "Mon"; default -> "?"; }` | `d switch { 1 => "Mon", _ => "?" }` |
| `case 6, 7 ->` | `6 or 7 =>` |
| `default` | `_` in a switch expression, `default:` in a statement |
| old `case 1:` can fall through to the next case | never falls through: each `case` ends with `break` |
| `cond ? a : b` | `cond ? a : b` (the same) |
