# Phone Book (SortedDictionary)

Keep a phone book that always lists names in **alphabetical order**. Read commands and answer each one:

| Command | Prints |
|---------|--------|
| `add NAME NUMBER` | `Added NAME`, or `Updated NAME` if the name was already there (the number is replaced) |
| `find NAME` | `NAME: NUMBER`, or `NAME not found` |
| `remove NAME` | `Removed NAME`, or `NAME not found` |
| `list` | one `NAME: NUMBER` line per contact, sorted by name, or `Phone book is empty` |

**Input**

- Line 1: `n`, the number of commands
- Then `n` commands. Names and numbers have no spaces.

**Output**

One answer per command (several lines for `list`).

**Things to know**

- `SortedDictionary` (Java's `TreeMap`) keeps its keys in order, so a `foreach` lists them alphabetically.
- `TryGetValue(name, out string number)` finds a value without looking twice.
- `Remove(key)` returns `true` when it removed something.
