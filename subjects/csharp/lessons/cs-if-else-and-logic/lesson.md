## In short

The comparison operators are `==` (equal), `!=` (different), `<`, `<=`, `>` and `>=`. Each one gives a `bool`, which you can store or print. Note the double `==`: a single `=` puts a value in a variable.

`if (condition) { … }` runs the block only when the condition is true. Add `else if` for another test and `else` for "everything else". C# checks from top to bottom and runs **only the first** true branch, as the slides show.

<!-- readings -->

![For score 83, the test score >= 90 is false, score >= 80 is true and prints B, and the else is skipped](else-if-steps.svg)

## 1. Comparisons give true or false

```csharp
int age = 17;
bool adult = age >= 18;
Console.WriteLine(adult);
Console.WriteLine(age == 17);
Console.WriteLine("ana" == "an" + "a");   // strings compare by their text
```

🧪 **Try it:** change `age` to 18 and predict the first line. Then write `if (age = 18)` and read the error.

## Practice

- Even or Odd
- Grade Calculator
