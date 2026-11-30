# Count Vowels

Read a line of text and count its **vowels**: `a`, `e`, `i`, `o` and `u`, in lowercase or uppercase. Everything else (other letters, spaces, digits, punctuation) doesn't count. For example, `Hello World` has 3 vowels.

**Input**

One line of text.

**Output**

The number of vowels.

**Things to know**

- `foreach (char c in text)` visits each character of a string, in order.
- `text.ToLower()` gives a lowercase copy, so you only need to check five vowels.
- `"aeiou".Contains(c)` is true when the character `c` is in that string.
