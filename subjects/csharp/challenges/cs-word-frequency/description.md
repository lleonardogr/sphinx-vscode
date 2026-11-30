# Word Frequency (Dictionary)

A **map** connects keys to values, like a dictionary connects words to definitions. Use one to count how many times each word appears.

Words are separated by single spaces. Ignore upper/lowercase.

**Input**

One line of words.

**Output**

Each different word with its count, in **alphabetical order**, one per line:

```
and: 1
cat: 1
the: 2
```

**Things to know**

- A `Dictionary<string, int>` maps each key to a value (Java's `HashMap`); a `SortedDictionary<string, int>` keeps the keys sorted (Java's `TreeMap`).
- `counts[key] = value` adds or replaces; `counts.GetValueOrDefault(key)` reads it, or `0` when the key isn't there.
- `foreach (var (key, value) in counts)` goes through the pairs.
