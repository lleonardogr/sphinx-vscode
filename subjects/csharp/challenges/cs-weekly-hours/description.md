# Weekly Study Hours (enum)

An **`enum`** is a type with a fixed set of values, like the days of the week. A **`Dictionary<Day, int>`** can map each day to its hours, and **`Enum.GetValues<Day>()`** lists the days in the order they are declared.

The `Day` enum is already written. Add up the hours studied on each day.

**Input**

- Line 1: the number of study sessions `n` (at least 1)
- Next `n` lines: a day (`MONDAY` … `SUNDAY`) and a number of hours (at least 1)

**Output**

All seven days **in week order** with their total hours (0 if none), then the day with the most hours. If there's a tie, choose the earliest day in the week.

```
MONDAY: 3
TUESDAY: 0
...
SUNDAY: 0
Busiest: WEDNESDAY
```

**Things to know**

- `enum Day { MONDAY, … }` defines the type; in a file with top-level statements, it goes **after** the statements. (C# usually writes enum values like `Monday`; here they match the input.)
- `Enum.Parse<Day>(text)` turns text into a value, and printing a `Day` prints its name.
- Java has `EnumMap`; in C#, a `Dictionary<Day, int>` does the job, or an `int[7]` indexed by `(int)day`.
