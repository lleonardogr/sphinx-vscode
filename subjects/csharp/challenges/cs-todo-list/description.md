# To-Do List (List<T>)

Arrays have a fixed size. A **`List<string>`** grows and shrinks as you add and remove items. Use one to manage a to-do list.

**Input**

- Line 1: the number of commands `n`
- Next `n` lines: one command each:
  - `add <item>`: add the item (one word) to the end of the list; prints nothing
  - `remove <item>`: remove the first occurrence of the item
  - `count`: how many items are in the list
  - `print`: show the list

**Output**

| Command | Prints |
|---------|--------|
| `remove` | `Removed <item>`, or `<item> not found` |
| `count` | `Items: <size>` |
| `print` | the items separated by `, `, or `(empty)` |

**Things to know**

- `List<string>` is C#'s growable list (Java's `ArrayList`): `var items = new List<string>();`.
- `Add`, `Remove` (returns `bool`), `Count`, `Contains` and `items[i]` cover most needs.
- A `switch` on the command picks what to do.
