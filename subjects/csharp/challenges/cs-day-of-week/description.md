# Day of the Week

Read a number from 1 to 7 and print the matching day of the week, where **1 is Monday** and **7 is Sunday**.

For any other number, print `Invalid day`.

**Input**

An integer `n`.

**Output**

`Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday`, or `Invalid day`.

Use a `switch` statement for this one.

**Things to know**

- A `switch` statement jumps to the `case` that matches the value. In C#, each `case` must end with `break` (or `return`): it never falls into the next one.
- `default:` runs when no case matches.
- C# also has **switch expressions**, which give a value: `string name = day switch { 1 => "Monday", _ => "?" };`. `_` matches anything.
