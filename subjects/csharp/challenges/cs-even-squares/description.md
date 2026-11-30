# Even Squares

**LINQ** (Language-Integrated Query) processes collections as a pipeline of steps instead of loops: *take these numbers → keep some → transform them → collect the result*. It's used everywhere in modern C# (Java's version is the Stream API), and it's a favourite in job interviews.

Read a list of numbers and print the **squares of the even numbers**, in their original order, separated by spaces. If there are no even numbers, print `(none)`.

**Solve it without `for`, `foreach` or `while` loops.**

**Input**

One line of integers separated by single spaces.

**Output**

The squares of the even numbers, separated by spaces, or `(none)`.

**Things to know**

- `Where(condition)` keeps the elements that pass (Java's `filter`); `Select(transform)` changes each one (Java's `map`).
- A method can be passed where a lambda goes: `Select(int.Parse)` is `Select(s => int.Parse(s))`.
- LINQ runs lazily: nothing happens until something asks for the results, like `string.Join` or `ToList()`.
