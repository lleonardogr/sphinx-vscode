# Clean Up a Name List

A sign-up form collected names with messy capitalization and duplicates. Clean the list up with LINQ:

1. **capitalize** each name: first letter uppercase, the rest lowercase (`bOB` → `Bob`);
2. remove **duplicates**;
3. **sort** alphabetically;
4. print them separated by `, `.

**Solve it without `for`, `foreach` or `while` loops.**

**Input**

One line of names separated by single spaces.

**Output**

The cleaned-up names, for example `Alice, Bob, Carol`.

**Things to know**

- Each LINQ step returns a new sequence, so the steps chain: `.Select(…).Distinct().Order()`.
- `Distinct()` drops repeats, keeping the first of each; `Order()` sorts the values themselves.
- Capitalize **before** `Distinct()`, so `bob` and `BOB` become the same `Bob`.
