# Title Case

Rewrite a sentence in **title case**: the first letter of every word in uppercase and the rest in lowercase.

`the qUICK BROWN fox` becomes `The Quick Brown Fox`.

**Input**

One line with one or more words made of letters, separated by single spaces.

**Output**

The same words in title case, separated by single spaces.

**Things to know**

- `word[..1]` is the text up to position 1 (the first letter), and `word[1..]` the text from position 1 on. `word.Substring(1)` does the same.
- `ToUpper()` and `ToLower()` return a new string; they don't change the original.
- `string.Join(" ", words)` glues the words back with a space between them.
