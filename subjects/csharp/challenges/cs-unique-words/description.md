# Unique Words (HashSet)

A **`HashSet<string>`** stores each value at most once, and checks whether it contains a value very quickly. Use one to analyse a sentence.

Words are separated by single spaces. Ignore upper/lowercase (`The` and `the` are the same word).

**Input**

One line of words.

**Output**

```
Unique words: <how many different words>
First repeat: <the first word that appears a second time>
```

If no word repeats, the second line is `No repeats`.

**Things to know**

- `HashSet<string>` keeps each value once. `Add` returns `true` when the value is new and `false` when it was already there.
- `seen.Count` is how many different values it holds.
- `null` means "no value yet": `string firstRepeat = null;`.
