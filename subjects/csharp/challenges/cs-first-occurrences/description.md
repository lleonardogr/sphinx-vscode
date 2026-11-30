# First Occurrences (HashSet and List)

Read a line of words and remove the repeated ones, keeping each word **where it first appeared**. Then say how many words were removed.

For `red blue red green blue red`:

```
Unique: red blue green
Removed duplicates: 3
```

**Input**

One line of words separated by single spaces. Case matters: `Code` and `code` are different words.

**Output**

`Unique:` followed by the words, then `Removed duplicates: k`.

**Things to know**

- A `HashSet` doesn't promise any order. Java has `LinkedHashSet` for "a set that remembers the order"; in C#, pair a `HashSet<string>` (fast "seen it?") with a `List<string>` (the order).
- `words.Length - unique.Count` is how many were removed.
- LINQ's `Distinct()` would do it in one call; here build it yourself.
