# Days in a Month (Switch Expression)

In C#, `switch` can also be an **expression** that gives a value. The value to test comes first, then one arm per case, `pattern => result`; `or` joins several values, and `_` matches everything else:

```csharp
int points = medal switch
{
    "gold" => 3,
    "silver" or "bronze" => 1,
    _ => 0,
};
```

Read a month number and a year, and print how many days that month has. February has 29 days in a leap year (divisible by 4 and not by 100, unless also divisible by 400) and 28 otherwise. For a month outside 1–12, print `Invalid month`.

**Use a switch expression (`value switch { … => … }`).**

**Input**

- Line 1: the month (an integer)
- Line 2: the year

**Output**

The number of days, or `Invalid month`.

**Things to know**

- In a switch expression, arms are separated by commas and the whole thing ends with `;`.
- It must give a value for every input, so it needs a `_ =>` arm (otherwise C# warns, and an unmatched value throws an exception).
- The leap-year rule, from the previous challenge: `(year % 4 == 0 && year % 100 != 0) || year % 400 == 0`.
