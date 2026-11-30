# Group Words by Length

LINQ's `GroupBy` splits a sequence into groups, like `GROUP BY` in SQL. Group words by their length.

**Solve it without `for`, `foreach` or `while` loops.**

**Input**

One line of words separated by single spaces.

**Output**

One line per length, **shortest first**. Each line has the length, `: `, and the words of that length in their original order, separated by `, `. For example:

```
1: a
3: cat, dog
5: house, mouse
```

**Things to know**

- `GroupBy(key)` gives groups; each group has a `Key` and is itself a sequence of its elements, in their original order (Java's `Collectors.groupingBy`).
- Groups come out in the order their keys first appear: sort them with `OrderBy(g => g.Key)`.
- `string.Join("\n", lines)` prints several lines at once.
