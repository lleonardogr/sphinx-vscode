# Anagrams

Two texts are **anagrams** when one uses exactly the same letters as the other, just in a different order. `listen` and `silent` are anagrams; `aab` and `abb` are not, because the counts of `a` and `b` differ.

Uppercase and lowercase count as the same letter, and spaces are ignored, so `Dormitory` and `dirty room` are anagrams.

**Input**

Two lines, each with a text made of letters and spaces.

**Output**

`Anagrams` or `Not anagrams`.

**Things to know**

- `text.ToLower().Replace(" ", "")` gives a lowercase copy without spaces.
- A `char` can be the variable of a `for` loop: `for (char c = 'a'; c <= 'z'; c++)`.
- Sorting both texts would also work, but here count the letters instead: no `Array.Sort` or `OrderBy`.
