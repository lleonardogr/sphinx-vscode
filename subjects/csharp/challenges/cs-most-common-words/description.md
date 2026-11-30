# Most Common Words

Find the `k` words that appear most often in a text. A **word** is a run of letters: everything else (spaces, punctuation, digits, apostrophes) separates words. Uppercase and lowercase count as the same word, and words are printed in lowercase.

Sort by **count, highest first**. Words with the same count go in **alphabetical order**.

For `k = 2` and `The cat and the hat. The END, and the cat!`:

```
the: 4
and: 2
```

(`and` and `cat` both appear twice; `and` comes first alphabetically.)

**Input**

- Line 1: `k` (1 ≤ k ≤ 100)
- Line 2: the text, with at least one letter

**Output**

`word: count` for the top `k` words, or for every word if there are fewer than `k`.

**Things to know**

- `Regex.Split(text, "[^a-z]+")` (`using System.Text.RegularExpressions;`) splits at every run of characters that aren't lowercase letters.
- `new List<KeyValuePair<string, int>>(counts)` copies a dictionary's pairs into a list you can sort.
- `list.Sort((a, b) => …)` takes a comparison that returns a negative number when `a` goes first: compare the counts in reverse, then the words.
